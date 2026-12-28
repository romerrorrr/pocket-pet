import { CUARTOS_2027 } from "./cuartos2027.js";

export const VENTANAS = {
    margen: 4,
    tam: [ 75, 69 ],
    cuartos: {
        libreria: Object.fromEntries(["amanecer","dia","atardecer","noche"].map(m => [m, {farola:[54,30]}])),
        observatorio: Object.fromEntries(["amanecer","dia","atardecer","noche"].map(m => [m, {ventanita:[25,37]}])),
        ceramica: Object.fromEntries(["amanecer","dia","atardecer","noche"].map(m => [m, {agua:[48,62]}])),
        guatape: {
            amanecer: {
                penol: [ 26, 11 ],
                orilla: [ [ 8, 43 ], [ 11, 43 ], [ 13, 43 ], [ 47, 43 ], [ 50, 43 ], [ 61, 43 ], [ 64, 43 ], [ 67, 43 ], [ 69, 43 ] ],
                agua: [ 44, 58 ]
            },
            dia: {
                penol: [ 26, 11 ],
                orilla: [ [ 8, 43 ], [ 11, 43 ], [ 13, 43 ], [ 47, 43 ], [ 50, 43 ], [ 61, 43 ], [ 64, 43 ], [ 67, 43 ], [ 69, 43 ] ],
                agua: [ 44, 58 ]
            },
            atardecer: {
                penol: [ 26, 11 ],
                orilla: [ [ 8, 43 ], [ 11, 43 ], [ 13, 43 ], [ 47, 43 ], [ 50, 43 ], [ 61, 43 ], [ 64, 43 ], [ 67, 43 ], [ 69, 43 ] ],
                agua: [ 44, 58 ]
            },
            noche: {
                penol: [ 26, 11 ],
                orilla: [ [ 8, 43 ], [ 11, 43 ], [ 13, 43 ], [ 47, 43 ], [ 50, 43 ], [ 61, 43 ], [ 64, 43 ], [ 67, 43 ], [ 69, 43 ] ],
                agua: [ 44, 58 ]
            }
        },
        finca: {
            amanecer: {
                casita: [ 36, 42 ],
                cafetal: [ 50, 66 ]
            },
            dia: {
                casita: [ 36, 42 ],
                cafetal: [ 50, 66 ]
            },
            atardecer: {
                casita: [ 36, 42 ],
                cafetal: [ 50, 66 ]
            },
            noche: {
                casita: [ 36, 42 ],
                cafetal: [ 50, 66 ]
            }
        },
        cabana: {
            amanecer: {
                ventanita: [ 50, 43 ],
                chimenea: [ 55, 34 ]
            },
            dia: {
                ventanita: [ 50, 43 ],
                chimenea: [ 55, 34 ]
            },
            atardecer: {
                ventanita: [ 50, 43 ],
                chimenea: [ 55, 34 ]
            },
            noche: {
                ventanita: [ 50, 43 ],
                chimenea: [ 55, 34 ]
            }
        },
        bote: {
            amanecer: {
                pagoda: [ 24, 24 ],
                agua: [ 41, 60 ],
                reflejo: 14
            },
            dia: {
                pagoda: [ 24, 24 ],
                agua: [ 41, 60 ],
                reflejo: 16
            },
            atardecer: {
                pagoda: [ 24, 24 ],
                agua: [ 41, 60 ],
                reflejo: 58
            },
            noche: {
                pagoda: [ 24, 24 ],
                agua: [ 41, 60 ],
                reflejo: 48
            }
        },
        te: {
            amanecer: {
                pagoda: [ 44, 24 ],
                agua: [ 39, 43 ],
                faroles: [ [ 22, 0 ], [ 54, 0 ] ]
            },
            dia: {
                pagoda: [ 44, 24 ],
                agua: [ 39, 43 ],
                faroles: [ [ 22, 0 ], [ 54, 0 ] ]
            },
            atardecer: {
                pagoda: [ 44, 24 ],
                agua: [ 39, 43 ],
                faroles: [ [ 22, 0 ], [ 54, 0 ] ]
            },
            noche: {
                pagoda: [ 44, 24 ],
                agua: [ 39, 43 ],
                faroles: [ [ 22, 0 ], [ 54, 0 ] ]
            }
        }
    }
};

for (const id in CUARTOS_2027) VENTANAS.cuartos[id] = { amanecer: {}, dia: {}, atardecer: {}, noche: {} };
