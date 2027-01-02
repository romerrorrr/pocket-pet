/* Barro: figuras de una sola pieza. Cada bulto se funde con el anterior, como arcilla, y se miran con rayos.
   Un bulto: tipo (0 elipsoide, 1 cono redondo), signo (1 suma, -1 talla), fundido k, centro, marco 3x3, medidas 4, grupo. */
#include <math.h>
#include <string.h>
#define N 21
#define MAXB 200
typedef const double *B;

static double bulto(B b, const double *p) {
    double d[3] = {p[0] - b[3], p[1] - b[4], p[2] - b[5]}, q[3];
    for (int i = 0; i < 3; i++) q[i] = b[6 + i * 3] * d[0] + b[7 + i * 3] * d[1] + b[8 + i * 3] * d[2];
    if (b[0] < .5) {
        double k0 = 0, k1 = 0;
        for (int i = 0; i < 3; i++) { double a = q[i] / b[15 + i]; k0 += a * a; a /= b[15 + i]; k1 += a * a; }
        k0 = sqrt(k0); k1 = sqrt(k1);
        return k1 < 1e-9 ? -b[16] : k0 * (k0 - 1) / k1;
    }
    /* cono redondo a lo largo de x del marco: largo, radio a, radio b, aplaste de z */
    double L = b[15], a = b[16], c = b[17], f = b[18];
    double r = sqrt(q[1] * q[1] + q[2] * q[2] / (f * f)), x = q[0], s = (a - c) / L, t = sqrt(fmax(0, 1 - s * s)), k = -r * s + x * t, e;
    if (k < 0) e = sqrt(r * r + x * x) - a;
    else if (k > t * L) e = sqrt(r * r + (x - L) * (x - L)) - c;
    else e = r * t + x * s - a;
    return e * (f < 1 ? f : 1);
}

static double mapa(const double *bs, const int *v, int n, const double *p, int *g) {
    double d = 1e9; int q = 0;
    for (int i = 0; i < n; i++) {
        B b = bs + v[i] * N;
        double e = bulto(b, p), k = b[2];
        if (b[1] > 0) {
            if (e < d) q = (int)b[19];
            double h = fmax(k - fabs(d - e), 0);
            d = fmin(d, e) - (k > 0 ? h * h / (4 * k) : 0);
        } else {
            e = -e;
            if (e > d) q = (int)b[19];
            double h = fmax(k - fabs(d - e), 0);
            d = fmax(d, e) + (k > 0 ? h * h / (4 * k) : 0);
        }
    }
    if (g) *g = q;
    return d;
}

static double radio(B b) {
    return b[0] < .5 ? fmax(b[15], fmax(b[16], b[17])) : b[15] + fmax(b[16], b[17]) * fmax(1, b[18]);
}

/* los bultos que un rayo puede tocar */
static int cerca(const double *bs, int n, const double *o, const double *d, int *v, double *t0, double *t1) {
    int m = 0; *t0 = 1e9; *t1 = -1e9;
    for (int i = 0; i < n; i++) {
        B b = bs + i * N;
        double c[3] = {b[3] - o[0], b[4] - o[1], b[5] - o[2]}, t = c[0] * d[0] + c[1] * d[1] + c[2] * d[2];
        double r = radio(b) + b[2] + .03, h = c[0] * c[0] + c[1] * c[1] + c[2] * c[2] - t * t;
        if (h > r * r) continue;
        v[m++] = i;
        double w = sqrt(r * r - h);
        if (b[1] > 0) { if (t - w < *t0) *t0 = t - w; if (t + w > *t1) *t1 = t + w; }
    }
    return m;
}

/* o: el ojo en el espacio de la figura; G: de la figura al mundo (3x3). Sale P, N en la figura, la distancia, el grupo y la oclusión. */
void mira(const double *bs, int n, int w, int h, double f, double cx, double cy, const double *o, const double *G, double *P, double *Nn, double *Z, int *Id, double *Ao) {
    int v[MAXB];
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
        int i = y * w + x; Z[i] = 1e9; Id[i] = -1;
        double u[3] = {(x + .5 - cx) / f, (cy - y - .5) / f, -1}, l = sqrt(u[0] * u[0] + u[1] * u[1] + 1), d[3];
        for (int k = 0; k < 3; k++) d[k] = (G[k] * u[0] + G[3 + k] * u[1] + G[6 + k] * u[2]) / l;
        double t, t1; int m = cerca(bs, n, o, d, v, &t, &t1);
        if (!m || t > t1) continue;
        if (t < .1) t = .1;
        for (int s = 0; s < 160 && t < t1; s++) {
            double p[3] = {o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t};
            int g; double e = mapa(bs, v, m, p, &g);
            if (e < .0016) {
                double q[3], a = .004;
                for (int k = 0; k < 3; k++) {
                    double z = p[k]; p[k] = z + a; double e1 = mapa(bs, v, m, p, 0);
                    p[k] = z - a; q[k] = e1 - mapa(bs, v, m, p, 0); p[k] = z;
                }
                double L = sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2]) + 1e-12;
                for (int k = 0; k < 3; k++) { P[i * 3 + k] = p[k]; Nn[i * 3 + k] = q[k] / L; }
                Z[i] = t; Id[i] = g;
                int todo[MAXB]; for (int k = 0; k < n; k++) todo[k] = k;
                double oc = 0, pe = 1;
                for (int k = 1; k < 5; k++) {
                    double r = .05 * k * k, z[3]; for (int j = 0; j < 3; j++) z[j] = p[j] + q[j] / L * r;
                    oc += pe * fmax(0, r - mapa(bs, todo, n, z, 0)) / r; pe *= .7;
                }
                Ao[i] = fmax(0, 1 - oc / 2.5);
                break;
            }
            t += e * .8;
        }
    }
}

/* sombra suave: cuánta luz llega de l a cada punto */
void sombra(const double *bs, int n, const double *P, int m, const double *l, double *S) {
    int v[MAXB];
    for (int i = 0; i < m; i++) {
        double t, t1, r = 1; int c = cerca(bs, n, P + i * 3, l, v, &t, &t1);
        if (c) for (double s = fmax(.07, t); s < t1 && r > .02;) {
            double p[3] = {P[i * 3] + l[0] * s, P[i * 3 + 1] + l[1] * s, P[i * 3 + 2] + l[2] * s}, e = mapa(bs, v, c, p, 0);
            r = fmin(r, fmax(0, .5 + e * 9 / s)); s += fmax(.03, e * .8);
        }
        S[i] = r < 0 ? 0 : r > 1 ? 1 : r;
    }
}
