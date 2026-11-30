# Current beacon – v2 (two pieces, fits a 256 mm plate)

Ø250 × 53 mm overall. Built for a 64×64 **P2** HUB75 panel (128 × 128 mm).
Front: 5 mm rounded outer edge, 1.5 mm rounded window edge. Back rim is square for a flat back plate.

## Print (Bambu P1S)
| File | Qty | Orientation | Notes |
|---|---|---|---|
| stl/shell.stl | 1 | front face down | bezel + body in one piece; textured PEI plate gives a matte front; no supports |
| stl/back.stl | 1 | flat | countersinks face the bed |
| stl/clip.stl | 4 | flat | hold the matrix against the window lip; countersink side faces up |
| stl/cut_template.stl | 1 | flat | guide for hand-cutting the frosted ring |

## Frosted ring
dxf/frosted_ring.dxf – 270° horseshoe, 24 mm wide, Ø234 outside, 1.5 mm (0.059 in) sheet. Same shape as cut_template.stl.
Pocket has 0.6 mm clearance per side and sits 0.5 mm below the face, so a hand cut within ±0.5 mm is fine.

## Hardware
| Qty | Screw | Where | Notes |
|---|---|---|---|
| 10 | **M3 × 10 mm flat (countersunk) head**, ISO 10642 / DIN 7991 | 6 × back plate → shell lugs, 4 × matrix clips → bosses | countersinks are printed into both the back plate and the clips, so every head sits flush |
All thread directly into the printed 2.6 mm pilot holes (no nuts, no inserts). Stainless (A2) recommended. Snug, don't crank.
Also: ~0.5 m WS2812B strip (10–12 mm wide; 495 mm visible + 20 mm hidden lead-in), suction cups, hot glue, clear epoxy.

## Assembly
1. Front: glue the frosted ring into its pocket (clear epoxy or acrylic cement on the ledges). Glue the printed QR (28 × 28 mm incl. white margin) into its 0.8 mm recess.
2. Back: matrix face-down against the window lip, between the corner guides; 4 clips.
3. HC-SR04 cans into the front holes; hot glue the board in its pocket.
4. LED strip on the channel floor, wired end at the OPEN end (bottom-right, seen from the front). The track runs 20 mm past the visible slot there, so the lead-in hides behind the face and the first LED sits under the rounded tip. Wires exit the open end toward the breadboard.
5. Matrix Portal onto the panel (solder Address E jumper); level shifter on foam tape. Cable out the rim notch (bottom center). Test.
6. Back plate on with 6 screws. Attach suction cups.

## Measure before printing (top of beacon_v2.scad)
matrix_t (panel thickness, default 15), sens_spacing (default 26), diff_t (default 1.5), qr_size / qr_depth (default 28 / 0.8), front_round (default 5), open_end ("right"/"left"), track_ext (default 20 mm).
