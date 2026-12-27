"""Lofted facial planes, swept locks and embossed armor in Blender Z-up coordinates."""
import forge as f
from forge import b, sin, cos, pi, rod, oval, Vector


def loft(mat, rows, smooth=True):
    n = len(rows[0])
    faces = []
    for i in range(len(rows) - 1):
        for j in range(n):
            k = (j + 1) % n
            faces.append((i * n + j, i * n + k, (i + 1) * n + k, (i + 1) * n + j))
    mesh = b.data.meshes.new(mat + " panel")
    mesh.from_pydata([v for row in rows for v in row], [], faces)
    uv = mesh.uv_layers.new()
    for loop in mesh.loops:
        row, col = divmod(loop.vertex_index, n)
        uv.data[loop.index].uv = (col / n, row / (len(rows) - 1))
    obj = b.data.objects.new(mat, mesh)
    b.context.collection.objects.link(obj)
    b.context.view_layer.objects.active = obj
    f.add(mat, (0, 0, 0), (1, 1, 1), smooth=smooth)


def sweep(mat, points, widths, depth=0.5, facets=8):
    pts = list(map(Vector, points))
    rows = []
    for i, p in enumerate(pts):
        tangent = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        across = tangent.cross(Vector((0, 1, 0))).normalized()
        normal = tangent.cross(across)
        rows.append(
            [
                p
                + widths[i]
                * (
                    across * cos(j * 2 * pi / facets)
                    + normal * depth * sin(j * 2 * pi / facets)
                )
                for j in range(facets)
            ]
        )
    loft(mat, rows, facets > 5)


def line(mat, pts, r):
    sweep(mat, pts, [r] * len(pts), 0.9, 6)


def lock(mat, start, bend, end, r):
    a, c, d = map(Vector, (start, bend, end))
    ts = [i / 10 for i in range(11)]
    sweep(
        mat,
        [a * (1 - t) ** 2 + c * 2 * t * (1 - t) + d * t * t for t in ts],
        [r * (1 - t) ** 0.72 * (0.6 + 1.5 * t) for t in ts],
        0.39,
    )


def portrait(z, hair, king, sage, lady):
    # Chin, jaw, cheekbones, brow and temples. Broad frontal plane around the eyes.
    levels = [
        (-0.25, 0.004, -0.135, 0.004),
        (-0.23, 0.061, -0.105, 0.081),
        (-0.19, 0.116, -0.067, 0.142),
        (-0.135, 0.16, -0.04, 0.182),
        (-0.07, 0.194, -0.023, 0.215),
        (-0.028, 0.205, -0.018, 0.206),
        (0.024, 0.206, -0.018, 0.212),
        (0.095, 0.211, -0.013, 0.218),
        (0.17, 0.191, 0, 0.196),
        (0.24, 0.14, 0, 0.151),
        (0.287, 0, 0, 0),
    ]
    rows = []
    for h, w, cy, d in levels:
        row = []
        for i in range(40):
            a = i * pi / 20
            row.append(
                (w * sin(a), cy - d * (cos(a) ** 0.57 if cos(a) > 0 else cos(a)), z + h)
            )
        rows.append(row)
    loft("skin", rows)
    sweep(
        "skin",
        [
            (0, -0.222, z + 0.017),
            (0, -0.24, z - 0.062),
            (0, -0.265, z - 0.091),
            (0, -0.233, z - 0.102),
        ],
        [0.007, 0.012, 0.016, 0.009],
        0.78,
    )
    sweep(
        "wine" if lady else "ink",
        [
            (-0.055, -0.217, z - 0.143),
            (-0.018, -0.223, z - 0.148),
            (0.023, -0.223, z - 0.147),
            (0.054, -0.217, z - 0.142),
        ],
        [0, 0.004, 0.004, 0],
    )
    oval(hair, 0, 0.052, z + 0.065, 0.234, 0.193, 0.249)
    oval(hair, 0, -0.022, z + 0.191, 0.194, 0.188, 0.123)
    length = 0.25 if sage else 0.69 if king else 0.96
    for i in range(-13, 14):
        a = i * 0.139
        lock(
            hair,
            (0.106 * sin(a), 0.122 * cos(a), z + 0.245),
            (0.349 * sin(a), 0.334 * cos(a), z + 0.087),
            (
                0.27 * sin(a),
                0.26 * cos(a) + 0.036,
                z - length * 0.87 + 0.054 * cos(9 * a),
            ),
            0.098,
        )
    for s in [-1, 1]:
        lock(
            "ink",
            (s * 0.029, -0.241, z + 0.03),
            (s * 0.106, -0.238, z + 0.078),
            (s * 0.169, -0.18, z + 0.06),
            0.01,
        )
        for j in range(9):
            a = j / 8
            lock(
                hair,
                (s * (0.035 + a * 0.11), 0.04, z + 0.205),
                (s * (0.34 + 0.07 * a), 0.1, z - 0.17),
                (s * (0.24 + 0.19 * a), 0.18, z - length + 0.13 * sin(j)),
                0.092,
            )
        for j in range(7):
            a = j / 6
            lock(
                hair,
                (s * (0.072 + 0.108 * a), -0.10, z + 0.226),
                (s * (0.237 + 0.079 * a), -0.265, z + 0.083 - 0.18 * a),
                (s * (0.157 + 0.166 * a), -0.209, z + 0.035 - length * 0.66 * a),
                0.047,
            )
        if sage:
            f.ring("inlay", s * 0.088, -0.277, z - 0.01, 0.071, 0.006)
        else:
            line(
                "inlay",
                [
                    (s * 0.208, -0.209, z - 0.075),
                    (s * 0.217, -0.246, z - 0.162),
                    (s * 0.221, -0.257, z - 0.249),
                ],
                0.005,
            )
            rod(
                "violet" if king else "pearl",
                (s * 0.22, -0.258, z - 0.21),
                (s * 0.22, -0.258, z - 0.309),
                0.025,
                0,
                6,
            )
    for j in range(11):
        a = (j - 5) / 5
        lock(
            hair,
            (0.032 + 0.085 * a, -0.125, z + 0.24),
            (0.019 + 0.143 * a, -0.28, z + 0.164),
            (
                -0.036 + 0.157 * a,
                -0.251,
                z + 0.043 + 0.052 * abs(a) + 0.034 * sin(j * 2),
            ),
            0.044,
        )
    if king:
        for s in [-1, 1]:
            for j in range(6):
                a = j / 5
                lock(
                    hair,
                    (s * (0.094 + 0.081 * a), -0.133, z + 0.197),
                    (s * (0.258 + 0.054 * a), -0.303, z - 0.027),
                    (s * (0.13 + 0.189 * a), -0.315, z - 0.355 - 0.085 * sin(j)),
                    0.029,
                )
            lock(
                hair,
                (s * 0.048, -0.217, z + 0.194),
                (s * 0.124, -0.303, z + 0.117),
                (s * 0.195, -0.248, z - 0.033),
                0.036,
            )
        lock(
            hair,
            (-0.036, -0.232, z + 0.191),
            (-0.116, -0.275, z + 0.119),
            (-0.115, -0.271, z + 0.009),
            0.03,
        )
    if not (king or lady):
        return
    for j in range(16):
        a = j * pi / 8

        def loc(r, h):
            return (r * sin(a), -r * cos(a), z + h)

        h = 0.46 if j % 2 else 0.325
        sweep(
            "inlay",
            [loc(0.248, 0.148), loc(0.272, 0.223), loc(0.26, h - 0.045), loc(0.306, h)],
            [0.015, 0.055, 0.022, 0],
            0.47,
            4,
        )
        oval("violet", *loc(0.297, 0.221), 0.012, 0.013, 0.017)
    for h, r in [(0.174, 0.263), (0.24, 0.273)]:
        line(
            "inlay",
            [
                (
                    r * sin(i * pi / 32),
                    -r * cos(i * pi / 32),
                    z + h + 0.014 * cos(i * pi / 4),
                )
                for i in range(65)
            ],
            0.012,
        )
    for s in [-1, 1]:
        lock(
            "inlay",
            (0, -0.278, z + 0.085),
            (s * 0.098, -0.306, z + 0.222),
            (s * 0.145, -0.286, z + 0.39),
            0.029,
        )
    sweep(
        "violet" if king else "wine",
        [(0, -0.29, z + 0.119), (0, -0.304, z + 0.218), (0, -0.284, z + 0.346)],
        [0, 0.046, 0],
        0.74,
        6,
    )


def eye(s, z, jewel):
    x = s * 0.088
    for mat, y, h in [("ink", -0.237, 0.029), ("silk", -0.242, 0.021)]:
        pts = []
        widths = []
        for j in range(17):
            t = j / 16
            pts.append(
                (
                    s * (0.029 + 0.13 * t),
                    y + 0.029 * t * t,
                    z - 0.023 + 0.026 * t + (0.004 if mat == "ink" else 0),
                )
            )
            widths.append(h * sin(pi * t) ** 0.83)
        sweep(mat, pts, widths, 0.27)
    lock(
        "ink",
        (s * 0.088, -0.242, z + 0.012),
        (s * 0.143, -0.226, z + 0.021),
        (s * 0.176, -0.213, z + 0.039),
        0.008,
    )
    for mat, y, r, h in [
        ("ink", -0.251, 0.022, 0.022),
        (jewel, -0.255, 0.019, 0.019),
        ("ink", -0.26, 0.008, 0.016),
    ]:
        oval(mat, x, y, z - 0.009, r, 0.004, h)
    oval("pearl", x - 0.007, -0.265, z + 0.001, 0.005, 0.003, 0.005)


def mask(z):
    oval("onyx", 0, 0.012, z, 0.212, 0.202, 0.274)
    for j in range(5):
        h = z + 0.14 - 0.075 * j
        for s in [-1, 1]:
            sweep(
                "cobalt",
                [
                    (s * 0.175, -0.068, h),
                    (s * 0.221, 0.065, h + 0.067),
                    (s * 0.162, 0.192, h + 0.071),
                    (0, 0.261, h + 0.055),
                ],
                [0.07, 0.086, 0.082, 0.055],
                0.56,
                5,
            )
            line(
                "steel",
                [
                    (s * 0.242, 0.049, h + 0.009),
                    (s * 0.168, 0.219, h + 0.016),
                    (0, 0.29, h),
                ],
                0.008,
            )
    for s in [-1, 1]:
        for j in range(4):
            h = z + 0.128 - j * 0.064
            sweep(
                "cobalt",
                [
                    (0, -0.29, h - 0.084),
                    (s * 0.13, -0.248, h),
                    (s * 0.241, -0.14, h + 0.016),
                    (s * (0.31 - j * 0.021), 0.12, h + 0.173),
                ],
                [0.024, 0.065, 0.078, 0],
                0.55,
                4,
            )
            line(
                "steel",
                [
                    (0, -0.302, h - 0.073),
                    (s * 0.137, -0.277, h + 0.02),
                    (s * 0.246, -0.16, h + 0.057),
                ],
                0.008,
            )
        for j in range(3):
            tip = (s * (0.36 + j * 0.108), 0.09, z + 0.54 - j * 0.116)
            sweep(
                "cobalt",
                [
                    (s * 0.125, 0.005, z + 0.07),
                    (s * 0.265, 0.02, z + 0.175),
                    (s * (0.348 + j * 0.087), 0.055, z + 0.37 - j * 0.085),
                    tip,
                ],
                [0.076, 0.091, 0.049, 0],
                0.8,
                5,
            )
            lock(
                "ice",
                (s * 0.147, -0.129, z + 0.118),
                (s * 0.31, -0.068, z + 0.163),
                tip,
                0.021,
            )
            lock(
                "steel",
                (s * (0.104 + 0.053 * j), -0.224 + j * 0.033, z - 0.06),
                (s * 0.114, -0.293, z - 0.226),
                (s * (0.027 + j * 0.044), -0.289, z - 0.306 + j * 0.026),
                0.046,
            )
    sweep(
        "steel",
        [
            (0, -0.24, z - 0.26),
            (0, -0.321, z - 0.04),
            (0, -0.291, z + 0.145),
            (0, -0.09, z + 0.46),
        ],
        [0, 0.046, 0.073, 0],
        0.74,
        4,
    )
    lock(
        "ice",
        (0, -0.345, z + 0.014),
        (0, -0.35, z + 0.148),
        (0, -0.175, z + 0.319),
        0.02,
    )


def mantle(s, w, z, ice, coat, trim):
    for j in range(4):
        h = z + 0.152 - j * 0.073
        reach = (0.53 if ice else 0.414) - j * 0.041
        pts = []
        edge = []
        thickness = []
        for k in range(15):
            t = k / 14
            x = s * (w - 0.092 + reach * t)
            y = -0.106 - 0.092 * sin(t * pi)
            arch = h + 0.097 * sin(t * pi) - 0.151 * t * t
            radius = 0.099 * (1 - t**4) + 0.002
            pts.append((x, y, arch))
            edge.append((x, y - radius * 1.27, arch - 0.039))
            thickness.append(radius)
        sweep(coat, pts, thickness, 1.46, 8)
        line(trim, edge, 0.011)
        for k in [3, 6, 9]:
            x, y, z0 = edge[k]
            lock(
                "ice" if ice else trim,
                (x, y, z0),
                (x + s * 0.037, y - 0.039, z0 + 0.063),
                (x + s * 0.076, y - 0.011, z0 + 0.095),
                0.014,
            )
    for j in range(5):
        x = w + 0.008 + j * 0.054
        sweep(
            coat if j % 2 else trim,
            [
                (s * x, 0.008, z + 0.114),
                (s * (x + 0.096), 0.064, z + 0.327),
                (s * (x + 0.201), 0.19, z + (0.66 if ice else 0.476) - 0.055 * j),
            ],
            [0.067, 0.059, 0],
            0.83,
            4,
        )
    for j in range(13):
        t = j / 12
        oval(
            trim,
            s * (w - 0.053 + 0.317 * t),
            -0.312,
            z + 0.061 - 0.115 * sin(pi * t),
            0.012,
            0.014,
            0.014,
        )


def drape(w, mat, trim, length):
    rows = []
    for i in range(17):
        t = i / 16
        row = []
        for j in range(96):
            a = j * pi / 48
            r = 0.22 + t * length
            row.append(
                (
                    r * sin(a),
                    (0.082 if mat == "velvet" else w * 0.85)
                    + 0.15 * t
                    + (0.074 + 0.071 * t) * cos(a)
                    + 0.038 * cos(14 * a),
                    1.62
                    - (0.7 if mat == "velvet" else 1.53) * t
                    + 0.022 * cos(a * 7) * t,
                )
            )
        rows.append(row)
    loft(mat, rows[::-1])
    for i in [13, 15, 16]:
        line(trim, rows[i] + [rows[i][0]], 0.008)


def gauntlet(hand, s, coat, trim, ice, grip):
    x, y, z = hand
    for j in range(4):
        a = s * (j - 1.5) * 0.038
        d = [0.136, 0.154, 0.144, 0.121][j]
        if grip:
            pts = [
                (x + a, y - 0.034, z + 0.044),
                (x + a, y - 0.07, z + 0.008),
                (x + a, y - 0.062, z - 0.052),
                (x + a, y - 0.011, z - 0.074),
            ]
        else:
            pts = [
                (x + a, y - 0.029, z + 0.022),
                (x + 1.13 * a, y - 0.091, z + 0.021),
                (x + 1.18 * a, y - d, z - 0.008),
                (x + 1.25 * a, y - d - 0.024, z - 0.071),
            ]
        sweep(coat, pts, [0.024, 0.022, 0.018, 0.012], 0.98)
        for p, q in zip(pts[1:], pts[2:]):
            rod(trim, p, Vector(p).lerp(Vector(q), 0.21), 0.022, 0.021)
        if ice and not grip:
            p = pts[-1]
            rod(trim, p, (p[0], p[1] + 0.022, p[2] - 0.05), 0.014, 0)
    sweep(
        coat,
        [
            (x - s * 0.044, y + 0.008, z),
            (x - s * 0.092, y - 0.044, z - 0.013),
            (x - s * 0.098, y - 0.104, z - 0.046),
            (x - s * 0.076, y - 0.122, z - 0.062),
        ],
        [0.037, 0.032, 0.022, 0.004],
        1,
    )
    for i in [-1, 1]:
        lock(
            trim,
            (x, y - 0.1, z + 0.028),
            (x + i * 0.062, y - 0.062, z + 0.069),
            (x + i * 0.075, y + 0.012, z + 0.029),
            0.012,
        )


def cuirass(w, h, coat, trim, ice):
    for s in [-1, 1]:
        for j in range(5):
            z = h + 0.197 + j * 0.089
            pts = []
            edge = []
            radii = []
            for k in range(13):
                t = k / 12
                a = t * pi * 0.49
                r = 0.066 * (1 - t**4) + 0.006
                x = s * (w + 0.032) * sin(a)
                y = -(w + 0.022) * cos(a)
                level = z + 0.18 * sin(a) - 0.093 * t**4
                pts.append((x, y, level))
                radii.append(r)
                edge.append((x, y - r * 0.73, level - 0.042))
            sweep(coat, pts, radii, 0.96)
            line(trim, edge, 0.009)
            if j in [2, 4]:
                for k in [2, 3, 4, 5, 6]:
                    x, y, z0 = edge[k]
                    lock(
                        "ice" if ice else trim,
                        (x, y, z0),
                        (x + s * 0.026, y - 0.028, z0 + 0.057),
                        (x + s * 0.092, y + 0.018, z0 + 0.081),
                        0.012,
                    )
        for j in range(3):
            lock(
                trim,
                (0, -w - 0.101, h + 0.474),
                (s * 0.14, -w - 0.089, h + 0.511 + j * 0.051),
                (s * 0.288, -0.226, h + 0.731 + j * 0.05),
                0.021,
            )


def gown(mat, trim, lady):
    for tier in range(3):
        rows = []
        for j in range(10):
            t = j / 9
            row = []
            for i in range(96):
                a = i * pi / 48
                h = 0.057 + tier * 0.285 + t * 0.6
                r = (
                    0.205
                    + (0.43 if lady else 0.315) * max(0, 1 - h / 1.28) ** 1.48
                    + 0.042 * (1 - t)
                    + 0.023 * cos(a * 14 + t)
                )
                row.append((r * sin(a), -r * cos(a), h + 0.044 * cos(7 * a) * (1 - t)))
            rows.append(row)
        loft(mat if tier != 1 else "ink", rows)
        for k in [0, 1]:
            line(trim, rows[k] + [rows[k][0]], 0.007)
        for j in range(0, 96, 12):
            line(trim, [row[j] for row in rows], 0.005)
    for s in [-1, 1]:
        for j in range(4):
            lock(
                trim,
                (0, -0.248, 1.23 + j * 0.064),
                (s * 0.209, -0.235, 1.43 + j * 0.073),
                (s * 0.245, -0.122, 1.651 + j * 0.028),
                0.012,
            )
        for j in range(4):
            lock(
                mat,
                (s * 0.151, -0.164, 1.698),
                (s * 0.34, -0.284, 1.94 - j * 0.052),
                (s * (0.533 - j * 0.036), -0.17, 1.883 - j * 0.092),
                0.068,
            )


def plumage(s, z):
    for layer in range(3):
        for j in range(12):
            a = j / 11
            p = (s * 0.19, 0.21 - 0.05 * layer, z - 0.027 * j)
            bend = (
                s * (0.711 - 0.108 * layer),
                0.28 - 0.077 * layer,
                z + 0.6 - 0.94 * a,
            )
            tip = (
                s * (1.19 - 0.237 * layer - 0.49 * a),
                0.421 - 0.109 * layer,
                z + 0.84 - 1.97 * a - 0.086 * layer,
            )
            lock("ink" if layer != 1 else "basalt", p, bend, tip, 0.122 - 0.016 * layer)
            lock(
                "basalt" if layer != 1 else "ink",
                (p[0], p[1] - 0.06, p[2]),
                (bend[0], bend[1] - 0.064, bend[2]),
                tip,
                0.015,
            )


def sabaton(foot, coat, trim):
    x, y, z = foot
    rows = []
    for h, w, d, c in [
        (0, 0.106, 0.192, -0.063),
        (0.028, 0.115, 0.201, -0.063),
        (0.057, 0.12, 0.215, -0.078),
        (0.098, 0.112, 0.202, -0.082),
        (0.139, 0.107, 0.162, -0.048),
        (0.188, 0.093, 0.109, -0.003),
        (0.256, 0.1, 0.106, 0),
    ]:
        rows.append(
            [
                (x + w * sin(a * pi / 12), y + c - d * cos(a * pi / 12), h)
                for a in range(24)
            ]
        )
    loft(coat, rows)
    for i in [1, 4, 6]:
        line(trim, rows[i] + [rows[i][0]], 0.007)
    for s in [-1, 1]:
        lock(
            trim,
            (x, y - 0.298, 0.053),
            (x + s * 0.073, y - 0.213, 0.112),
            (x + s * 0.104, y - 0.037, 0.203),
            0.012,
        )
