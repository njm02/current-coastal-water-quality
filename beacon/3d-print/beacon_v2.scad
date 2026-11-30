/*  Current beacon — v2, two-piece enclosure for a 256 x 256 mm bed (Bambu P1S)
    OpenSCAD 2021.01+.  Units mm.

    PRINTED
      part="shell"  bezel + body in one piece. Print FRONT FACE DOWN.
                    Front pockets: frosted ring diffuser (glued in from the front, flush)
                    and a shallow QR-code inlay between the window and the sensor.
      part="back"   flat back plate, countersunk screws only (suction cups go here).
      part="clip"   matrix retaining clip, print 4.
      part="cut_template"  2 mm printed guide in the exact frosted-ring shape: trace, rough-cut, sand to it.
    LASER-CUT / HAND-CUT
      part="ring_diffuser_2d"  frosted horseshoe, 1.5 mm. Glues in from the front.
    No window acrylic: the matrix sits directly behind the window lip.
    Front edges are rounded (outer edge and window); the back rim stays square.
*/

part    = "assembly"; // [assembly, shell, back, clip, cut_template, ring_diffuser_2d]
explode = 0;
$fn     = 180;

// ---------- face ----------
face_d    = 250;   // fits a 256 mm plate with 3 mm margin
ring_d    = 210;   // ring centerline — centered between the matrix corners and the screw lugs
ring_span = 270;   // horseshoe, gap at the bottom
slot_w    = 18;    // visible ring width (max that clears matrix corners + lugs)

// ---------- matrix: 64x64 P2 ----------
matrix_pitch = 2;     // P2 = 128 mm. P2.5 (160 mm) does not fit inside a Ø216 ring.
matrix_px    = 64;
matrix_t     = 15;    // panel thickness incl. back frame — MEASURE YOURS

// ---------- stack ----------
front_t       = 4;    // face thickness (window lip in front of the matrix)
front_round   = 5;    // radius of the rounded outer front edge
window_round  = 1.5;  // radius of the rounded window edge
diff_t        = 1.5;  // frosted sheet thickness (0.059 in)
diff_recess   = 0.5;  // diffuser sits this far below the face; the shadow line hides small cut gaps
diff_fit      = 1.2;  // total pocket clearance across the width (0.6 per side) for a hand-cut piece
diff_overlap  = 3;    // frosted ring extends this far past the slot on each side
chan_depth    = 18;   // diffuser back face to strip (spec 15–25)
chan_wall     = 1.6;
open_end      = "right"; // channel end left open for the strip's wires, as seen from the FRONT: "right" or "left"
track_ext     = 20;      // mm the strip track continues past the visible slot at the open end, so the
                         // strip's wired lead-in sits out of sight and LEDs reach the rounded tip
wall_t        = 2.4;
shell_depth   = 50;
back_t        = 3;
fit           = 0.4;

// ---------- HC-SR04 in the horseshoe gap ----------
sens_y       = -106;
sens_spacing = 26;     // transducer center-to-center — measure your module
sens_hole_d  = 16.6;
sens_board   = [45, 20];
sens_frame_h = 10;

// ---------- QR-code inlay (between window and sensor) ----------
qr_size   = 28;     // pocket side; your printed square incl. its white margin
qr_depth  = 0.8;    // recess depth: paper/sticker + glue sits flush or just below
qr_y      = -80.4;  // pocket center
qr_corner = 1;

// ---------- fasteners / cable ----------
pilot_d     = 2.6;     // M3 self-tapping
clear_d     = 3.4;
boss_angles = [0, 60, 120, 180, 240, 300];
notch_angle = 270;     // cable exit notch in the back rim of the wall (270 = bottom center)
notch_w     = 9;
notch_h     = 12;

// ---------- derived ----------
face_r      = face_d/2;
ring_r      = ring_d/2;
matrix_size = matrix_px*matrix_pitch;
mhalf       = matrix_size/2;
window_d    = matrix_size - 2;                // max: 1 mm lip at the panel's edge midpoints
front_stack = front_t;                        // panel face sits here
ring_diff_w = slot_w + 2*diff_overlap;
diff_back   = diff_recess + diff_t;           // back face of the frosted piece
ring_a0     = 270 + (360-ring_span)/2;
// shell is modelled face-down, so the front view is mirrored in x: front-right = the 225° end
open_a      = (open_end == "right") ? ring_a0 + ring_span : ring_a0;
open_dir    = (open_end == "right") ? 1 : -1;
ext_deg     = track_ext/ring_r*180/PI;
ext_a0      = (open_dir > 0) ? open_a : open_a - ext_deg;
chan_in_r   = ring_r - slot_w/2 - chan_wall;
chan_out_r  = ring_r + slot_w/2 + chan_wall;
boss_r      = 3.5;
boss_rc     = face_r - wall_t - 2.6;
clip_rc     = mhalf + 0.3 + 4;

assert(face_d <= 254, "Too big for a 256 mm plate.");
assert(diff_back <= front_stack - 1.5, "Frosted ring too thick for the face; increase front_t.");
assert(qr_y + qr_size/2 < -window_d/2 - 3, "QR pocket runs into the window.");
assert(qr_y - qr_size/2 > sens_y + sens_hole_d/2 + 3, "QR pocket runs into the sensor holes.");
assert(sqrt(2)*mhalf + 3 < chan_in_r, "Matrix corners hit the ring channel: use a smaller panel or a bigger ring.");
assert(boss_rc - boss_r > chan_out_r, "Back-plate bosses collide with the ring channel.");
echo(str("Window Ø", window_d, ", strip length ≈ ", round(PI*ring_d*ring_span/360), " mm"));

// ---------- 2D helpers ----------
module sector(r, a0, span) {
    n = max(3, ceil(span/2));
    polygon(concat([[0,0]], [for (i=[0:n]) r*[cos(a0+span*i/n), sin(a0+span*i/n)]]));
}
module arc_band(r, w, a0=ring_a0, span=ring_span) {
    intersection() {
        difference() { circle(r=r+w/2); circle(r=r-w/2); }
        sector(r+w, a0, span);
    }
    for (a=[a0, a0+span]) translate(r*[cos(a), sin(a)]) circle(d=w, $fn=48);
}
module sector_band(r, w, a0, span) {   // arc band with square (unrounded) ends
    intersection() {
        difference() { circle(r=r+w/2); circle(r=r-w/2); }
        sector(r+w, a0, span);
    }
}
module corner_L() {
    s = mhalf + 0.3;
    translate([s, s]) { translate([0,-12]) square([2,14]); translate([-12,0]) square([14,2]); }
}

// ---------- shell: bezel + body, printed face down ----------
module shell() {
    difference() {
        union() {
            linear_extrude(front_stack) circle(r=face_r);                                   // face
            linear_extrude(shell_depth) difference() { circle(r=face_r); circle(r=face_r-wall_t); }
            linear_extrude(diff_back+chan_depth+chan_wall) arc_band(ring_r, slot_w+2*chan_wall); // ring channel
            linear_extrude(diff_back+chan_depth+chan_wall)                                        // track extension
                sector_band(ring_r, slot_w+2*chan_wall, ext_a0, ext_deg);
            for (a=boss_angles) rotate(a) linear_extrude(shell_depth) hull() {               // back-plate lugs
                translate([boss_rc,0]) circle(r=boss_r, $fn=40);
                translate([face_r-wall_t-0.5, -boss_r]) square([1, 2*boss_r]);
            }
            for (a=[0,90,180,270]) rotate(a) translate([clip_rc,0,0])                         // clip bosses
                cylinder(r=4, h=front_stack+matrix_t, $fn=40);
            for (a=[0,90,180,270]) rotate(a) translate([0,0,front_stack])                     // corner guides
                linear_extrude(6) corner_L();
            translate([0, sens_y, 0]) linear_extrude(front_stack+sens_frame_h) difference() { // sensor pocket
                offset(delta=1.6) square(sens_board+[0.6,0.6], center=true);
                square(sens_board+[0.6,0.6], center=true);
            }
        }
        translate([0,0,-1]) cylinder(d=window_d, h=front_stack+2);                            // window
        translate([0,0,-1]) linear_extrude(diff_back+chan_depth+1) arc_band(ring_r, slot_w);  // slot + channel void
        translate([0,0,-1]) linear_extrude(diff_back+1) arc_band(ring_r, ring_diff_w+diff_fit); // frosted ring pocket
        translate([0, qr_y, -1]) linear_extrude(qr_depth+1)                                     // QR inlay
            offset(r=qr_corner) square(qr_size - 2*qr_corner, center=true);
        for (s=[-1,1]) translate([s*sens_spacing/2, sens_y, -1]) cylinder(d=sens_hole_d, h=front_stack+2, $fn=64);
        for (a=boss_angles) rotate(a) translate([boss_rc,0,shell_depth-12]) cylinder(d=pilot_d, h=13, $fn=24);
        for (a=[0,90,180,270]) rotate(a) translate([clip_rc,0,front_stack+matrix_t-9]) cylinder(d=pilot_d, h=10, $fn=24);  // 9 mm deep: fits M3x10 through a 3 mm clip
        // track extension void: behind the face only, square open end (no end wall)
        translate([0,0,front_stack]) linear_extrude(diff_back+chan_depth-front_stack)
            sector_band(ring_r, slot_w, ext_a0 - (open_dir>0 ? 0.5 : 0), ext_deg + 0.5);
        translate([0,0,front_stack]) linear_extrude(diff_back+chan_depth+chan_wall+1)            // clip anything past the open end
            sector_band(ring_r, slot_w+2*chan_wall+1, (open_dir>0 ? open_a+ext_deg : open_a-ext_deg-15), 15);
        rotate(notch_angle) translate([face_r-wall_t-1, -notch_w/2, shell_depth-notch_h])     // cable notch
            cube([wall_t+2, notch_w, notch_h+1]);
        rotate_extrude($fn=240) difference() {                                               // rounded outer front edge
            translate([face_r-front_round, -1]) square([front_round+2, front_round+1]);
            translate([face_r-front_round, front_round]) circle(r=front_round, $fn=64);
        }
        rotate_extrude($fn=240) difference() {                                               // rounded window edge
            translate([window_d/2-1, -1]) square([window_round+1, window_round+1]);
            translate([window_d/2+window_round, window_round]) circle(r=window_round, $fn=32);
        }
    }
}

// ---------- flat back plate ----------
module back_plate() {
    difference() {
        cylinder(r=face_r, h=back_t);
        for (a=boss_angles) rotate(a) translate([boss_rc,0,0]) {
            translate([0,0,-1]) cylinder(d=clear_d, h=back_t+2, $fn=24);
            translate([0,0,-0.01]) cylinder(d1=6.6, d2=clear_d, h=1.6, $fn=24);  // countersink, outside face
        }
    }
}

module clip() {   // takes the same M3 x 10 countersunk screw as the back plate (3 mm clip + 7 mm into the boss)
    difference() {
        linear_extrude(3) hull() { circle(r=5, $fn=32); translate([-13,0]) circle(r=5, $fn=32); }
        translate([0,0,-1]) cylinder(d=clear_d, h=5, $fn=24);
        translate([0,0,3-1.6+0.01]) cylinder(d1=clear_d, d2=6.6, h=1.6, $fn=24);   // countersink on the top (screw-head) side
    }
}

// ---------- assembly (built face down, flipped to show the front) ----------
module assembly() {
    e = explode;
    rotate([0,180,0]) {
        color("WhiteSmoke") shell();
        color([1,1,1,0.75]) translate([0,0,diff_recess-e*0.8]) linear_extrude(diff_t) arc_band(ring_r, ring_diff_w); // frosted ring
        color([1,0.82,0.1,0.8]) translate([0,0,-0.06-e*0.8]) linear_extrude(0.05) arc_band(ring_r, slot_w); // preview only: glow
        translate([0, qr_y, -e*0.8]) { color("White") translate([-qr_size/2+0.2, -qr_size/2+0.2, 0]) cube([qr_size-0.4, qr_size-0.4, 0.3]);
            color("Black") for (i=[0:6], j=[0:6]) if ((i*3+j*5+i*j)%3==0) translate([-10.5+i*3, -10.5+j*3, -0.05]) cube([3,3,0.1]); } // placeholder QR
        color("#1c1c1c") translate([-mhalf,-mhalf,front_stack+e*1.2]) cube([matrix_size, matrix_size, matrix_t]);
        color("Gold") translate([0,0,diff_back+chan_depth-2+e*0.3]) linear_extrude(2) arc_band(ring_r, 10);
        color("SteelBlue") translate([0, sens_y, 12+e*0.6]) {
            translate([-sens_board[0]/2, -sens_board[1]/2, 0]) cube([sens_board[0], sens_board[1], 1.6]);
            for (s=[-1,1]) translate([s*sens_spacing/2, 0, -12]) cylinder(d=16, h=12, $fn=48);
        }
        color("DimGray") for (a=[0,90,180,270]) rotate(a)
            translate([clip_rc, 0, front_stack+matrix_t+e*1.8]) clip();
        color("Silver") translate([0,0,shell_depth+back_t+e*3]) rotate([0,180,0]) back_plate();
    }
}

if      (part == "shell")   shell();
else if (part == "back")    back_plate();
else if (part == "clip")    clip();
else if (part == "cut_template") linear_extrude(2) arc_band(ring_r, ring_diff_w);
else if (part == "ring_diffuser_2d") arc_band(ring_r, ring_diff_w);
else                        assembly();
