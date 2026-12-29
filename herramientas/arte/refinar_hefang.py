"""Refine the five Hefang sprites in place, preserving poses and pixel grid."""
from pathlib import Path
from PIL import Image

ASSETS=Path(__file__).resolve().parents[2] / "assets"

# One main material and one accent per visitor. Do not recolor eyes, mouths,
# skin, outlines or sprites belonging to the original four neighbors.
PALETAS = {
    "critico": {
        "3d514c":"2f4c48", "526b61":"527666", "a0afa0":"a1bca3",
        "865755":"954e50", "ad746a":"c27d76", "bb8074":"d69580",
        "826044":"936448", "e5cba0":"eed4a1", "d9b87a":"e5bb75",
        "55483c":"69513f"
    },
    "chef": {
        "f1e9d3":"faf0d7", "e5ddc7":"e9dbbf", "c9c4b4":"cabea7",
        "b9c8ba":"9ec0af", "8ea89a":"658e84", "d8ded0":"d6e6cf",
        "d1dccc":"c8d9c3", "a45b4b":"b65749", "746c5b":"736454",
        "9e754e":"ad784d", "c4935d":"dcaa64"
    },
    "coleccionista": {
        "62758f":"537394", "455a74":"374f73", "41566f":"2f465f",
        "bf9f72":"cfaa68", "e9d4a5":"f3d59c",
        "a77761":"b47257", "e1ba97":"f0c49b", "d2aa8d":"dfa785",
        "bfa48c":"ceb093"
    },
    "fotografo": {
        "74664b":"4f654e", "6f654a":"56705a", "987b52":"a48252",
        "b8b090":"ccbc91", "544d46":"44444d", "55463a":"604b48",
        "728f98":"6b9ba7", "40575d":"466777", "c6d9ca":"d2ebd9",
        "313a3c":"303f50", "ae9b78":"d0a56d"
    },
    "comerciante": {
        "98584b":"a4504c", "6e3e3a":"763a43", "713f3e":"84414d",
        "d5b579":"e0b875", "c09960":"c59054", "dfba7e":"eac882",
        "957043":"a17442", "eed69c":"f5db99", "987453":"a47a5d",
        "d6b18a":"e7bd8f"
    }
}

def rgb(h): return tuple(bytes.fromhex(h)) + (255,)

def colorear(im, id, cuerpo):
    im=im.convert("RGBA")
    p=im.load()
    mapa={rgb(a):rgb(b) for a,b in PALETAS[id].items()}
    for y in range(im.height):
        for x in range(im.width):
            p[x,y]=mapa.get(p[x,y],p[x,y])
    if not cuerpo:return im
    def marca(zona, materiales, color, mod, fase):
        x0,y0,x1,y1=zona
        permitidos={rgb(h) for h in materiales.split()}
        for y in range(y0,y1):
            for x in range(x0,x1):
                if (x+3*y)%mod==fase and p[x,y] in permitidos:p[x,y]=rgb(color)
    if id=="critico":
        # Flecks of woven tweed, and the fore-edge on the critique journal.
        marca((17,53,65,77),"2f4c48","3c5d54",11,3)
        marca((26,63,37,75),"936448","b78255",7,5)
    elif id=="chef":
        # Pleats in the toque and the stitched rim of the celadon apron.
        marca((23,5,59,24),"cabea7","dfd2b8",4,2)
        marca((28,63,56,77),"658e84","76a295",7,0)
    elif id=="coleccionista":
        # Brass stitch on the coat and clean highlight on the clay pot.
        marca((17,55,39,76),"537394","6486a4",9,3)
        marca((49,63,61,77),"b47257","ca9277",7,5)
    elif id=="fotografo":
        # Canvas weave and a strong cool highlight on the glass.
        marca((18,58,65,78),"4f654e","607962",10,0)
        marca((30,62,55,74),"6b9ba7","aad0d0",5,1)
    elif id=="comerciante":
        # Warp and shine on the wicker are confined to the basket, not clothes.
        marca((18,61,34,76),"c59054","d9ae71",6,2)
        marca((43,53,65,77),"763a43","8c464a",9,7)
    return im

for id in PALETAS:
    for variant in ("","_saludo"):
        f=ASSETS/"npcs"/f"npc_{id}{variant}.png"
        im=colorear(Image.open(f),id,True)
        im.save(f)
        (ASSETS/"restaurante"/f"cliente_{id}{variant}.png").write_bytes(f.read_bytes())
    f=ASSETS/"restaurante"/f"retrato_{id}.png"
    colorear(Image.open(f),id,False).save(f)
