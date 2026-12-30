import postgres from "npm:postgres@3.4.5";
import { relay } from "./relay.js";
const sql=postgres(Deno.env.get("SUPABASE_DB_URL")!,{prepare:false,max:1});
const origin="https://romerrorrr.github.io";

Deno.serve(async request=>{
    const headers={"Access-Control-Allow-Origin":origin||"null","Access-Control-Allow-Headers":"content-type",
        "Access-Control-Allow-Methods":"POST, OPTIONS","Cache-Control":"no-store","Vary":"Origin"};
    if(request.headers.get("Origin")!==origin)return new Response(null,{status:403});
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers});
    if(request.method!=="POST"||!request.headers.get("content-type")?.startsWith("application/json"))return new Response(null,{status:405,headers});
    try {
        const body=await request.text();
        if(body.length>500000)throw Error();
        const data=JSON.parse(body);
        const result=await sql.begin(async tx=>{
            await tx.unsafe("select pg_advisory_xact_lock(27418561)");
            const setup=data?.op==="create"?(await tx.unsafe("select digest from pocket_pair.activation where slot=1 and expires>now()"))[0]?.digest:null;
            const result=await relay(async (q:string,...args:(string|number)[])=>{
                let n=0;
                return await tx.unsafe(q.replaceAll("?",()=>"$"+(++n)),args);
            },data,setup);
            if(data?.op==="approve"&&result.state==="linked")await tx.unsafe("delete from pocket_pair.activation where slot=1");
            return result;
        });
        return Response.json(result,{headers});
    } catch (error) {
        return Response.json({error:"unavailable"},{status:error instanceof Error && error.message==="denied"?403:503,headers});
    }
});
