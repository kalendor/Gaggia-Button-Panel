const board = {
 "bom": [
  [
   "Qty",
   "Component",
   "Specification / location"
  ],
  [
   1,
   "Seeed Studio XIAO ESP32-C6",
   "Pulsante firmware · USB-C data cable"
  ],
  [
   1,
   "ElectroCookie",
   "30 rows × 10 holes, split banks, four rails, 88.9 × 52.1 mm"
  ],
  [
   9,
   "PC817C",
   "DIP-4, U1–U9. Verify output current with actual loads."
  ],
  [
   3,
   "Illuminated momentary buttons",
   "Normally open, separate LED returns, internal resistor rated for 5 V, low current"
  ],
  [
   1,
   "Four-channel relay module",
   "5 V, LOW trigger, compatible input current and rated contacts"
  ],
  [
   1,
   "External regulated 5 V supply",
   "Reference 3 A. Size for actual peak current and enclosure temperature."
  ],
  [
   3,
   "Three-way screw terminal",
   "5.08 mm pitch, TB1–TB3"
  ],
  [
   2,
   "Female socket strip",
   "7 positions, 2.54 mm pitch"
  ],
  [
   1,
   "GaggiMate Pro",
   "Existing controller and verified switch harness"
  ],
  [
   1,
   "SSR 1 · System power",
   "Pulsante relay CH1 controls this SSR. It switches the AC feed to GaggiMate."
  ],
  [
   1,
   "SSR 2 · Boiler heater",
   "GaggiMate controls heater power. Count the existing heater SSR if fitted."
  ],
  [
   "Set",
   "Assembly supplies",
   "Insulated wire, heat shrink, rated splices, standoffs, labels"
  ],
  [
   "Optional",
   "Accessory loads",
   "5 V display and tank light with suitable current limiting and supply budget"
  ],
  [
   3,
   "680 Ω · ¼ W",
   "R1, R4, R7"
  ],
  [
   6,
   "10k Ω · ¼ W",
   "R2, R5, R8, R22, R23, R24"
  ],
  [
   3,
   "1k Ω · ¼ W",
   "R3, R6, R9"
  ],
  [
   3,
   "1N4148",
   "D1, D2, D3"
  ],
  [
   3,
   "100nF ceramic",
   "C1, C2, C3"
  ],
  [
   6,
   "330 Ω · ¼ W",
   "R10, R12, R14, R16, R18, R20"
  ],
  [
   6,
   "47k Ω · ¼ W",
   "R11, R13, R15, R17, R19, R21"
  ],
  [
   1,
   "100uF electrolytic (16V or 25V)",
   "C4"
  ],
  [
   2,
   "100nF ceramic (50V)",
   "C5, C7"
  ],
  [
   1,
   "10uF electrolytic (16V or 25V)",
   "C6"
  ]
 ],
 "steps": [
  [
   1,
   "01 Prepare",
   "Scope",
   "",
   "",
   "Use the nine-PC817C Pulsante layout only. Verify all parts and operating currents on your bench before installation."
  ],
  [
   2,
   "01 Prepare",
   "Power isolated",
   "",
   "",
   "Unplug all machine, DC and USB power. Keep relay COM/NO/NC load wiring disconnected throughout bench work. This checklist covers low-voltage wiring only."
  ],
  [
   3,
   "01 Prepare",
   "Orientation",
   "Row 1: top",
   "Row 30: bottom",
   "View COMPONENT side: A–E left; F–J right; XIAO USB points down toward row 30. Underside soldering view is mirrored. Board hole D10 is NOT the XIAO pin called D10."
  ],
  [
   4,
   "01 Prepare",
   "Copper",
   "A–E, same row",
   "F–J, same row",
   "With bare board unpowered, verify each five-hole strip has continuity. Verify E-to-F across the center is open and neighboring numbered rows are not connected. No trace cuts in this design."
  ],
  [
   5,
   "01 Prepare",
   "Label rails",
   "Left outer: L+ / 5V",
   "Left inner: L− / GND",
   "Label the actual rails. Right inner = R− / GND; right outer = R+ / 3V3. These are project labels, not factory hole numbers."
  ],
  [
   6,
   "01 Prepare",
   "Rail continuity",
   "Each rail end",
   "Same rail other end",
   "Check all four rails end-to-end. Inspect factory power-jumper pads; do not bridge rails merely because jumper pads are adjacent. Stop if rail connectivity differs from the plan."
  ],
  [
   7,
   "01 Prepare",
   "Separate rails",
   "L+ / 5V",
   "R+ / 3V3",
   "On the bare board, confirm the two positive rails are isolated from each other and from both ground rails. Never join 5V to 3V3."
  ],
  [
   8,
   "01 Prepare",
   "Rail landing rule",
   "",
   "",
   "Every instruction naming a rail uses a separate unused pad on that verified continuous rail. Choose and mark these physical pads during dry-fit; record them in Notes. Do not force several leads into one hole."
  ],
  [
   9,
   "01 Prepare",
   "HOLD: dry-fit",
   "3 terminal blocks",
   "9 PC817C + XIAO",
   "Dry-fit ALL parts together before soldering. Check your 5 mm terminal pitch against the board’s 5.08 mm two-row spacing, body clearance, resistor leads and header width. If anything collides, stop for a revised placement."
  ],
  [
   10,
   "01 Prepare",
   "HOLD: LED outputs",
   "One 330Ω / PC817C circuit",
   "Each actual button LED",
   "Prototype each LED output off-board at 5V, with its built-in LED resistor. Confirm full brightness and reliable OFF. Confirm operating current against the actual optocoupler and LED specifications."
  ],
  [
   11,
   "01 Prepare",
   "HOLD: relay outputs",
   "One 330Ω / PC817C circuit",
   "IN1 + IN4 together",
   "Prototype the LOW-trigger output with 10k collector-to-5V pull-up. Confirm both relay coils engage together with the optocoupler on and release when off. Test other inputs too. Target ON voltage ≤0.3V, subject to module specification. Never drive coils directly from PC817C."
  ],
  [
   12,
   "01 Prepare",
   "HOLD: firmware",
   "Firmware 5.0",
   "New Pulsante layout",
   "Use the supplied XIAO ESP32-C6 source. Confirm power D10, brew D7 and steam D8."
  ],
  [
   13,
   "02 Inventory",
   "PC817C",
   "9 DIP-4",
   "",
   "Identify and set aside PC817C. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   14,
   "02 Inventory",
   "680Ω",
   "3 × ¼W",
   "",
   "Identify and set aside 680Ω. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   15,
   "02 Inventory",
   "10kΩ",
   "6 × ¼W",
   "",
   "Identify and set aside 10kΩ. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   16,
   "02 Inventory",
   "1kΩ",
   "3 × ¼W",
   "",
   "Identify and set aside 1kΩ. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   17,
   "02 Inventory",
   "330Ω",
   "6 × ¼W",
   "",
   "Identify and set aside 330Ω. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   18,
   "02 Inventory",
   "47kΩ",
   "6 × ¼W",
   "",
   "Identify and set aside 47kΩ. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   19,
   "02 Inventory",
   "1N4148",
   "3",
   "",
   "Identify and set aside 1N4148. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   20,
   "02 Inventory",
   "100nF ceramic",
   "5, 50V",
   "",
   "Identify and set aside 100nF ceramic. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   21,
   "02 Inventory",
   "100µF electrolytic",
   "1, 16V or 25V",
   "",
   "Identify and set aside 100µF electrolytic. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   22,
   "02 Inventory",
   "10µF electrolytic",
   "1, 16V or 25V",
   "",
   "Identify and set aside 10µF electrolytic. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   23,
   "02 Inventory",
   "Terminal blocks",
   "3 × three-position, nominal 5 mm",
   "",
   "Identify and set aside Terminal blocks. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   24,
   "02 Inventory",
   "Female headers",
   "2 × seven-position, 2.54 mm",
   "",
   "Identify and set aside Female headers. Verify value/type before installation; do not rely on colors in the illustration."
  ],
  [
   25,
   "02 Inventory",
   "Miscellaneous",
   "ElectroCookie board, insulated wire, sleeves, labels, strain relief",
   "",
   "Identify and set aside Miscellaneous. Verify value/type before installation; do not rely on colors in the illustration. Confirm two separate SSRs for the complete machine. CH1 controls the system power SSR. GaggiMate controls the boiler SSR."
  ],
  [
   26,
   "03 Mount",
   "Header dry-fit",
   "D24:D30",
   "H24:H30",
   "Install female header strips at these holes. Tack one pin each, check XIAO alignment without power, remove XIAO and finish soldering. Keep solder out of sockets."
  ],
  [
   27,
   "03 Mount",
   "Header D24",
   "XIAO D7",
   "D24",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   28,
   "03 Mount",
   "Header H24",
   "XIAO D6",
   "H24",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. This signal is unused; add no output jumper."
  ],
  [
   29,
   "03 Mount",
   "Header D25",
   "XIAO D8",
   "D25",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   30,
   "03 Mount",
   "Header H25",
   "XIAO D5",
   "H25",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   31,
   "03 Mount",
   "Header D26",
   "XIAO D9",
   "D26",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. This signal is unused; add no output jumper."
  ],
  [
   32,
   "03 Mount",
   "Header H26",
   "XIAO D4",
   "H26",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   33,
   "03 Mount",
   "Header D27",
   "XIAO D10",
   "D27",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   34,
   "03 Mount",
   "Header H27",
   "XIAO D3",
   "H27",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   35,
   "03 Mount",
   "Header D28",
   "XIAO 3V3",
   "D28",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   36,
   "03 Mount",
   "Header H28",
   "XIAO D2",
   "H28",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   37,
   "03 Mount",
   "Header D29",
   "XIAO GND",
   "D29",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   38,
   "03 Mount",
   "Header H29",
   "XIAO D1",
   "H29",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   39,
   "03 Mount",
   "Header D30",
   "XIAO 5V",
   "D30",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   40,
   "03 Mount",
   "Header H30",
   "XIAO D0",
   "H30",
   "Solder/check this header leg. USB faces row 30; verify the actual board label before inserting XIAO. "
  ],
  [
   41,
   "03 Mount",
   "TB1",
   "A3 / A5 / A7",
   "",
   "Fit terminal block with wire-entry accessible from board edge. Confirm body clearance before soldering; no added copper links between its three contacts."
  ],
  [
   42,
   "03 Mount",
   "TB1 contact 1",
   "Power NO",
   "A3",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   43,
   "03 Mount",
   "TB1 contact 2",
   "Brew NO",
   "A5",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   44,
   "03 Mount",
   "TB1 contact 3",
   "Steam NO",
   "A7",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   45,
   "03 Mount",
   "TB2",
   "J10 / J12 / J14",
   "",
   "Fit terminal block with wire-entry accessible from board edge. Confirm body clearance before soldering; no added copper links between its three contacts."
  ],
  [
   46,
   "03 Mount",
   "TB2 contact 1",
   "Power LED−",
   "J10",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   47,
   "03 Mount",
   "TB2 contact 2",
   "Brew LED−",
   "J12",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   48,
   "03 Mount",
   "TB2 contact 3",
   "Steam LED−",
   "J14",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   49,
   "03 Mount",
   "TB3",
   "J17 / J19 / J21",
   "",
   "Fit terminal block with wire-entry accessible from board edge. Confirm body clearance before soldering; no added copper links between its three contacts."
  ],
  [
   50,
   "03 Mount",
   "TB3 contact 1",
   "IN1 + IN4",
   "J17",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   51,
   "03 Mount",
   "TB3 contact 2",
   "IN2",
   "J19",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   52,
   "03 Mount",
   "TB3 contact 3",
   "IN3",
   "J21",
   "Solder this terminal pin; label its screw position. Verify it only joins the intended five-hole strip."
  ],
  [
   53,
   "04 Optocouplers",
   "U1",
   "Power button",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   54,
   "04 Optocouplers",
   "U1.1",
   "Pin 1 — anode",
   "E2",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   55,
   "04 Optocouplers",
   "U1.2",
   "Pin 2 — cathode",
   "E3",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   56,
   "04 Optocouplers",
   "U1.3",
   "Pin 3 — emitter",
   "F3",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   57,
   "04 Optocouplers",
   "U1.4",
   "Pin 4 — collector",
   "F2",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   58,
   "04 Optocouplers",
   "U2",
   "Brew button",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   59,
   "04 Optocouplers",
   "U2.1",
   "Pin 1 — anode",
   "E4",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   60,
   "04 Optocouplers",
   "U2.2",
   "Pin 2 — cathode",
   "E5",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   61,
   "04 Optocouplers",
   "U2.3",
   "Pin 3 — emitter",
   "F5",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   62,
   "04 Optocouplers",
   "U2.4",
   "Pin 4 — collector",
   "F4",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   63,
   "04 Optocouplers",
   "U3",
   "Steam button",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   64,
   "04 Optocouplers",
   "U3.1",
   "Pin 1 — anode",
   "E6",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   65,
   "04 Optocouplers",
   "U3.2",
   "Pin 2 — cathode",
   "E7",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   66,
   "04 Optocouplers",
   "U3.3",
   "Pin 3 — emitter",
   "F7",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   67,
   "04 Optocouplers",
   "U3.4",
   "Pin 4 — collector",
   "F6",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   68,
   "04 Optocouplers",
   "U4",
   "Power LED",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   69,
   "04 Optocouplers",
   "U4.1",
   "Pin 1 — anode",
   "E10",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   70,
   "04 Optocouplers",
   "U4.2",
   "Pin 2 — cathode",
   "E11",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   71,
   "04 Optocouplers",
   "U4.3",
   "Pin 3 — emitter",
   "F11",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   72,
   "04 Optocouplers",
   "U4.4",
   "Pin 4 — collector",
   "F10",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   73,
   "04 Optocouplers",
   "U5",
   "Brew LED",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   74,
   "04 Optocouplers",
   "U5.1",
   "Pin 1 — anode",
   "E12",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   75,
   "04 Optocouplers",
   "U5.2",
   "Pin 2 — cathode",
   "E13",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   76,
   "04 Optocouplers",
   "U5.3",
   "Pin 3 — emitter",
   "F13",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   77,
   "04 Optocouplers",
   "U5.4",
   "Pin 4 — collector",
   "F12",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   78,
   "04 Optocouplers",
   "U6",
   "Steam LED",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   79,
   "04 Optocouplers",
   "U6.1",
   "Pin 1 — anode",
   "E14",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   80,
   "04 Optocouplers",
   "U6.2",
   "Pin 2 — cathode",
   "E15",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   81,
   "04 Optocouplers",
   "U6.3",
   "Pin 3 — emitter",
   "F15",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   82,
   "04 Optocouplers",
   "U6.4",
   "Pin 4 — collector",
   "F14",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   83,
   "04 Optocouplers",
   "U7",
   "Power relay",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   84,
   "04 Optocouplers",
   "U7.1",
   "Pin 1 — anode",
   "E17",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   85,
   "04 Optocouplers",
   "U7.2",
   "Pin 2 — cathode",
   "E18",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   86,
   "04 Optocouplers",
   "U7.3",
   "Pin 3 — emitter",
   "F18",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   87,
   "04 Optocouplers",
   "U7.4",
   "Pin 4 — collector",
   "F17",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   88,
   "04 Optocouplers",
   "U8",
   "Brew relay",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   89,
   "04 Optocouplers",
   "U8.1",
   "Pin 1 — anode",
   "E19",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   90,
   "04 Optocouplers",
   "U8.2",
   "Pin 2 — cathode",
   "E20",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   91,
   "04 Optocouplers",
   "U8.3",
   "Pin 3 — emitter",
   "F20",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   92,
   "04 Optocouplers",
   "U8.4",
   "Pin 4 — collector",
   "F19",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   93,
   "04 Optocouplers",
   "U9",
   "Steam relay",
   "PC817C DIP-4",
   "Place across center gap. Viewed from top with pin-1 dot toward row 1: pin 1 upper-left, 2 lower-left, 3 lower-right, 4 upper-right. Confirm manufacturer pinout on actual part."
  ],
  [
   94,
   "04 Optocouplers",
   "U9.1",
   "Pin 1 — anode",
   "E21",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   95,
   "04 Optocouplers",
   "U9.2",
   "Pin 2 — cathode",
   "E22",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   96,
   "04 Optocouplers",
   "U9.3",
   "Pin 3 — emitter",
   "F22",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   97,
   "04 Optocouplers",
   "U9.4",
   "Pin 4 — collector",
   "F21",
   "Solder only this lead to the named hole. Check for bridges and inspect the joint."
  ],
  [
   98,
   "05 Passives",
   "R1 lead 1",
   "680 ohm: first lead",
   "B2",
   "Verify resistance out of circuit before soldering."
  ],
  [
   99,
   "05 Passives",
   "R1 lead 2",
   "680 ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is B2."
  ],
  [
   100,
   "05 Passives",
   "R2 lead 1",
   "10k ohm: first lead",
   "I2",
   "Verify resistance out of circuit before soldering."
  ],
  [
   101,
   "05 Passives",
   "R2 lead 2",
   "10k ohm: second lead",
   "R+ / 3V3 rail",
   "Complete the SAME component: other end is I2."
  ],
  [
   102,
   "05 Passives",
   "R3 lead 1",
   "1k ohm: first lead",
   "G2",
   "Verify resistance out of circuit before soldering. Use an insulated extension; connect only the two named holes."
  ],
  [
   103,
   "05 Passives",
   "R3 lead 2",
   "1k ohm: second lead",
   "G1",
   "Complete the SAME component: other end is G2. Use an insulated extension; connect only the two named holes."
  ],
  [
   104,
   "05 Passives",
   "D1 lead 1",
   "1N4148: striped cathode",
   "C2",
   "Reverse-voltage protection across optocoupler input. STRIPE at C2; unstriped end at C3. Stand upright."
  ],
  [
   105,
   "05 Passives",
   "D1 lead 2",
   "1N4148: unstriped anode",
   "C3",
   "Complete the SAME component: other end is C2. STRIPE at C2; unstriped end at C3. Stand upright."
  ],
  [
   106,
   "05 Passives",
   "C1 lead 1",
   "100nF ceramic: first lead",
   "J1",
   "Ceramic is nonpolar; both leads must connect. Either way round. Sleeve any extended leads."
  ],
  [
   107,
   "05 Passives",
   "C1 lead 2",
   "100nF ceramic: second lead",
   "R− / GND rail",
   "Complete the SAME component: other end is J1. Either way round. Sleeve any extended leads."
  ],
  [
   108,
   "05 Passives",
   "R4 lead 1",
   "680 ohm: first lead",
   "B4",
   "Verify resistance out of circuit before soldering."
  ],
  [
   109,
   "05 Passives",
   "R4 lead 2",
   "680 ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is B4."
  ],
  [
   110,
   "05 Passives",
   "R5 lead 1",
   "10k ohm: first lead",
   "I4",
   "Verify resistance out of circuit before soldering."
  ],
  [
   111,
   "05 Passives",
   "R5 lead 2",
   "10k ohm: second lead",
   "R+ / 3V3 rail",
   "Complete the SAME component: other end is I4."
  ],
  [
   112,
   "05 Passives",
   "R6 lead 1",
   "1k ohm: first lead",
   "G4",
   "Verify resistance out of circuit before soldering. Use an insulated extension; connect only the two named holes."
  ],
  [
   113,
   "05 Passives",
   "R6 lead 2",
   "1k ohm: second lead",
   "G8",
   "Complete the SAME component: other end is G4. Use an insulated extension; connect only the two named holes."
  ],
  [
   114,
   "05 Passives",
   "D2 lead 1",
   "1N4148: striped cathode",
   "C4",
   "Reverse-voltage protection across optocoupler input. STRIPE at C4; unstriped end at C5. Stand upright."
  ],
  [
   115,
   "05 Passives",
   "D2 lead 2",
   "1N4148: unstriped anode",
   "C5",
   "Complete the SAME component: other end is C4. STRIPE at C4; unstriped end at C5. Stand upright."
  ],
  [
   116,
   "05 Passives",
   "C2 lead 1",
   "100nF ceramic: first lead",
   "J8",
   "Ceramic is nonpolar; both leads must connect. Either way round. Sleeve any extended leads."
  ],
  [
   117,
   "05 Passives",
   "C2 lead 2",
   "100nF ceramic: second lead",
   "R− / GND rail",
   "Complete the SAME component: other end is J8. Either way round. Sleeve any extended leads."
  ],
  [
   118,
   "05 Passives",
   "R7 lead 1",
   "680 ohm: first lead",
   "B6",
   "Verify resistance out of circuit before soldering."
  ],
  [
   119,
   "05 Passives",
   "R7 lead 2",
   "680 ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is B6."
  ],
  [
   120,
   "05 Passives",
   "R8 lead 1",
   "10k ohm: first lead",
   "I6",
   "Verify resistance out of circuit before soldering."
  ],
  [
   121,
   "05 Passives",
   "R8 lead 2",
   "10k ohm: second lead",
   "R+ / 3V3 rail",
   "Complete the SAME component: other end is I6."
  ],
  [
   122,
   "05 Passives",
   "R9 lead 1",
   "1k ohm: first lead",
   "G6",
   "Verify resistance out of circuit before soldering. Use an insulated extension; connect only the two named holes."
  ],
  [
   123,
   "05 Passives",
   "R9 lead 2",
   "1k ohm: second lead",
   "G16",
   "Complete the SAME component: other end is G6. Use an insulated extension; connect only the two named holes."
  ],
  [
   124,
   "05 Passives",
   "D3 lead 1",
   "1N4148: striped cathode",
   "C6",
   "Reverse-voltage protection across optocoupler input. STRIPE at C6; unstriped end at C7. Stand upright."
  ],
  [
   125,
   "05 Passives",
   "D3 lead 2",
   "1N4148: unstriped anode",
   "C7",
   "Complete the SAME component: other end is C6. STRIPE at C6; unstriped end at C7. Stand upright."
  ],
  [
   126,
   "05 Passives",
   "C3 lead 1",
   "100nF ceramic: first lead",
   "J16",
   "Ceramic is nonpolar; both leads must connect. Either way round. Sleeve any extended leads."
  ],
  [
   127,
   "05 Passives",
   "C3 lead 2",
   "100nF ceramic: second lead",
   "R− / GND rail",
   "Complete the SAME component: other end is J16. Either way round. Sleeve any extended leads."
  ],
  [
   128,
   "05 Passives",
   "R10 lead 1",
   "330 ohm: first lead",
   "B10",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   129,
   "05 Passives",
   "R10 lead 2",
   "330 ohm: second lead",
   "J27",
   "Complete the SAME component: other end is B10. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   130,
   "05 Passives",
   "R11 lead 1",
   "47k ohm: first lead",
   "C10",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   131,
   "05 Passives",
   "R11 lead 2",
   "47k ohm: second lead",
   "C11",
   "Complete the SAME component: other end is C10. Stand upright; never bridge the resistor with solder."
  ],
  [
   132,
   "05 Passives",
   "R12 lead 1",
   "330 ohm: first lead",
   "B12",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   133,
   "05 Passives",
   "R12 lead 2",
   "330 ohm: second lead",
   "J26",
   "Complete the SAME component: other end is B12. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   134,
   "05 Passives",
   "R13 lead 1",
   "47k ohm: first lead",
   "C12",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   135,
   "05 Passives",
   "R13 lead 2",
   "47k ohm: second lead",
   "C13",
   "Complete the SAME component: other end is C12. Stand upright; never bridge the resistor with solder."
  ],
  [
   136,
   "05 Passives",
   "R14 lead 1",
   "330 ohm: first lead",
   "B14",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   137,
   "05 Passives",
   "R14 lead 2",
   "330 ohm: second lead",
   "J25",
   "Complete the SAME component: other end is B14. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   138,
   "05 Passives",
   "R15 lead 1",
   "47k ohm: first lead",
   "C14",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   139,
   "05 Passives",
   "R15 lead 2",
   "47k ohm: second lead",
   "C15",
   "Complete the SAME component: other end is C14. Stand upright; never bridge the resistor with solder."
  ],
  [
   140,
   "05 Passives",
   "R16 lead 1",
   "330 ohm: first lead",
   "B17",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   141,
   "05 Passives",
   "R16 lead 2",
   "330 ohm: second lead",
   "A27",
   "Complete the SAME component: other end is B17. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   142,
   "05 Passives",
   "R17 lead 1",
   "47k ohm: first lead",
   "C17",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   143,
   "05 Passives",
   "R17 lead 2",
   "47k ohm: second lead",
   "C18",
   "Complete the SAME component: other end is C17. Stand upright; never bridge the resistor with solder."
  ],
  [
   144,
   "05 Passives",
   "R18 lead 1",
   "330 ohm: first lead",
   "B19",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   145,
   "05 Passives",
   "R18 lead 2",
   "330 ohm: second lead",
   "A24",
   "Complete the SAME component: other end is B19. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   146,
   "05 Passives",
   "R19 lead 1",
   "47k ohm: first lead",
   "C19",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   147,
   "05 Passives",
   "R19 lead 2",
   "47k ohm: second lead",
   "C20",
   "Complete the SAME component: other end is C19. Stand upright; never bridge the resistor with solder."
  ],
  [
   148,
   "05 Passives",
   "R20 lead 1",
   "330 ohm: first lead",
   "B21",
   "Verify resistance out of circuit before soldering. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   149,
   "05 Passives",
   "R20 lead 2",
   "330 ohm: second lead",
   "A25",
   "Complete the SAME component: other end is B21. Stand upright at B hole; insulated wire from free lead to XIAO pad."
  ],
  [
   150,
   "05 Passives",
   "R21 lead 1",
   "47k ohm: first lead",
   "C21",
   "Verify resistance out of circuit before soldering. Stand upright; never bridge the resistor with solder."
  ],
  [
   151,
   "05 Passives",
   "R21 lead 2",
   "47k ohm: second lead",
   "C22",
   "Complete the SAME component: other end is C21. Stand upright; never bridge the resistor with solder."
  ],
  [
   152,
   "05 Passives",
   "R22 lead 1",
   "10k ohm: first lead",
   "I17",
   "Verify resistance out of circuit before soldering. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  ],
  [
   153,
   "05 Passives",
   "R22 lead 2",
   "10k ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is I17. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin. Route an insulated extension across the board without contacting intermediate pads."
  ],
  [
   154,
   "05 Passives",
   "R23 lead 1",
   "10k ohm: first lead",
   "I19",
   "Verify resistance out of circuit before soldering. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  ],
  [
   155,
   "05 Passives",
   "R23 lead 2",
   "10k ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is I19. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin. Route an insulated extension across the board without contacting intermediate pads."
  ],
  [
   156,
   "05 Passives",
   "R24 lead 1",
   "10k ohm: first lead",
   "I21",
   "Verify resistance out of circuit before soldering. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  ],
  [
   157,
   "05 Passives",
   "R24 lead 2",
   "10k ohm: second lead",
   "L+ / 5V rail",
   "Complete the SAME component: other end is I21. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin. Route an insulated extension across the board without contacting intermediate pads."
  ],
  [
   158,
   "05 Passives",
   "C4 lead 1",
   "100uF electrolytic (16V or 25V): positive (+) lead",
   "A9",
   "Supply smoothing; polarity matters. POSITIVE lead at A9. NEGATIVE striped lead to GND via sleeved extension."
  ],
  [
   159,
   "05 Passives",
   "C4 lead 2",
   "100uF electrolytic (16V or 25V): striped negative (−) lead",
   "L− / GND rail",
   "Complete the SAME component: other end is A9. POSITIVE lead at A9. NEGATIVE striped lead to GND via sleeved extension."
  ],
  [
   160,
   "05 Passives",
   "C5 lead 1",
   "100nF ceramic (50V): first lead",
   "B9",
   "Ceramic is nonpolar; both leads must connect. Either way round. Other lead reaches GND using sleeved extension."
  ],
  [
   161,
   "05 Passives",
   "C5 lead 2",
   "100nF ceramic (50V): second lead",
   "L− / GND rail",
   "Complete the SAME component: other end is B9. Either way round. Other lead reaches GND using sleeved extension."
  ],
  [
   162,
   "05 Passives",
   "C6 lead 1",
   "10uF electrolytic (16V or 25V): positive (+) lead",
   "A23",
   "Supply smoothing; polarity matters. POSITIVE lead at A23. NEGATIVE striped lead to GND via sleeved extension."
  ],
  [
   163,
   "05 Passives",
   "C6 lead 2",
   "10uF electrolytic (16V or 25V): striped negative (−) lead",
   "L− / GND rail",
   "Complete the SAME component: other end is A23. POSITIVE lead at A23. NEGATIVE striped lead to GND via sleeved extension."
  ],
  [
   164,
   "05 Passives",
   "C7 lead 1",
   "100nF ceramic (50V): first lead",
   "B23",
   "Ceramic is nonpolar; both leads must connect. Either way round. Other lead reaches GND using sleeved extension."
  ],
  [
   165,
   "05 Passives",
   "C7 lead 2",
   "100nF ceramic (50V): second lead",
   "L− / GND rail",
   "Complete the SAME component: other end is B23. Either way round. Other lead reaches GND using sleeved extension."
  ],
  [
   166,
   "06 Jumpers",
   "W01",
   "I3",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   167,
   "06 Jumpers",
   "W02",
   "I1",
   "J30",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   168,
   "06 Jumpers",
   "W03",
   "I5",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   169,
   "06 Jumpers",
   "W04",
   "I8",
   "J29",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   170,
   "06 Jumpers",
   "W05",
   "I7",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   171,
   "06 Jumpers",
   "W06",
   "I16",
   "J28",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   172,
   "06 Jumpers",
   "W07",
   "B11",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   173,
   "06 Jumpers",
   "W08",
   "I11",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   174,
   "06 Jumpers",
   "W09",
   "B13",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   175,
   "06 Jumpers",
   "W10",
   "I13",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   176,
   "06 Jumpers",
   "W11",
   "B15",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   177,
   "06 Jumpers",
   "W12",
   "I15",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   178,
   "06 Jumpers",
   "W13",
   "B18",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   179,
   "06 Jumpers",
   "W14",
   "I18",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   180,
   "06 Jumpers",
   "W15",
   "B20",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   181,
   "06 Jumpers",
   "W16",
   "I20",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   182,
   "06 Jumpers",
   "W17",
   "B22",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   183,
   "06 Jumpers",
   "W18",
   "I22",
   "R− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   184,
   "06 Jumpers",
   "W19",
   "C9",
   "L+ / 5V rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   185,
   "06 Jumpers",
   "W20",
   "C23",
   "R+ / 3V3 rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   186,
   "06 Jumpers",
   "W21",
   "A28",
   "R+ / 3V3 rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   187,
   "06 Jumpers",
   "W22",
   "A29",
   "L− / GND rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   188,
   "06 Jumpers",
   "W23",
   "A30",
   "L+ / 5V rail",
   "Install one insulated point-to-point jumper. Solder both ends; check end-to-end continuity and no accidental connection to intermediate holes. Record any rail landing pad."
  ],
  [
   189,
   "06 Jumpers",
   "W24 — ground link",
   "L− / GND rail",
   "R− / GND rail",
   "Install the explicit ground-rail jumper. Verify continuity between both rails. This shared ground means signal buffering, not complete galvanic isolation."
  ],
  [
   190,
   "07 Inspect",
   "All joints",
   "",
   "",
   "Inspect all solder joints under magnification. Clip/sleeve protruding leads. No loose strands, bare crossings, solder bridges, or component bodies resting on exposed leads."
  ],
  [
   191,
   "07 Inspect",
   "Rail feeds",
   "A30 / C9",
   "5V rail",
   "Confirm A30 and C9 each connect to 5V via their listed jumpers. C4 positive is A9; C5 first lead is B9. A9/B9/C9 share the row; no extra bridging wire needed."
  ],
  [
   192,
   "07 Inspect",
   "3V3 feeds",
   "A28 / C23",
   "3V3 rail",
   "Confirm A28 and C23 each connect to 3V3. C6 positive is A23; C7 first lead is B23. A23/B23/C23 share the row. Never feed this rail from external 5V."
  ],
  [
   193,
   "07 Inspect",
   "Ground feeds",
   "A29",
   "Both GND rails",
   "Confirm A29 and the ground-rail link are soldered. Confirm every capacitor ground lead and all listed optocoupler ground jumpers reach GND."
  ],
  [
   194,
   "07 Inspect",
   "U1 isolation",
   "E2 / E3",
   "F2",
   "With XIAO absent and no power, check for an accidental metallic bridge from the 5V button-input side to the collector/input-signal side. Semiconductor/resistor paths mean a continuity beep alone is not a complete test."
  ],
  [
   195,
   "07 Inspect",
   "U2 isolation",
   "E4 / E5",
   "F4",
   "With XIAO absent and no power, check for an accidental metallic bridge from the 5V button-input side to the collector/input-signal side. Semiconductor/resistor paths mean a continuity beep alone is not a complete test."
  ],
  [
   196,
   "07 Inspect",
   "U3 isolation",
   "E6 / E7",
   "F6",
   "With XIAO absent and no power, check for an accidental metallic bridge from the 5V button-input side to the collector/input-signal side. Semiconductor/resistor paths mean a continuity beep alone is not a complete test."
  ],
  [
   197,
   "07 Inspect",
   "Output isolation",
   "J17 / J19 / J21",
   "A27 / A24 / A25",
   "Check that no direct wire connects a 5V relay collector to an ESP32 output. Each path crosses the optical device; 330Ω resistors belong on its input side."
  ],
  [
   198,
   "07 Inspect",
   "Rail resistance",
   "5V to GND; 3V3 to GND",
   "5V to 3V3",
   "With power removed and XIAO unplugged, check for unexpected low-resistance shorts. Capacitors may initially charge from the meter; wait for settling. Investigate persistent near-zero resistance."
  ],
  [
   199,
   "08 External wiring",
   "Remove old links",
   "Old GPIO-to-relay wires",
   "Old relay IN pull-downs",
   "Remove direct ESP-to-IN wiring and the old 10k IN-to-GND pull-downs. R22–R24 now pull the relay inputs UP to 5V. Leave no path from those 5V collector nets to GPIOs."
  ],
  [
   200,
   "08 External wiring",
   "Separate LED grounds",
   "Button LED− terminals",
   "Switch common/GND",
   "Remove external LED− to switch-GND links. With buttons disconnected, confirm LED− and switch common are separate. Stop if internally connected; this low-side LED design is incompatible without revision."
  ],
  [
   201,
   "08 External wiring",
   "E01",
   "External regulated 5V +",
   "L+ / 5V rail",
   "Connect DC positive with power OFF. Keep mains supply off this board. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   202,
   "08 External wiring",
   "E02",
   "External regulated 5V −",
   "L− / GND rail",
   "Connect DC return with power OFF. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   203,
   "08 External wiring",
   "E03",
   "L+ / 5V rail",
   "Power button LED+",
   "Dedicated 5V LED feed; the button must include its specified internal current-limiting resistor. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   204,
   "08 External wiring",
   "E04",
   "L+ / 5V rail",
   "Brew button LED+",
   "Dedicated 5V LED feed. This connection was previously only a drawing note. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   205,
   "08 External wiring",
   "E05",
   "L+ / 5V rail",
   "Steam button LED+",
   "Dedicated 5V LED feed. Use a separate free rail pad for each wire. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   206,
   "08 External wiring",
   "E06",
   "Power button LED−",
   "TB2 / J10",
   "Keep this negative wire separate from ground; U4 switches it. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   207,
   "08 External wiring",
   "E07",
   "Brew button LED−",
   "TB2 / J12",
   "Keep this negative wire separate from ground; U5 switches it. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   208,
   "08 External wiring",
   "E08",
   "Steam button LED−",
   "TB2 / J14",
   "Keep this negative wire separate from ground; U6 switches it. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   209,
   "08 External wiring",
   "E09",
   "Power button NO",
   "TB1 / A3",
   "NO contact only; do not confuse with LED terminals. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   210,
   "08 External wiring",
   "E10",
   "Brew button NO",
   "TB1 / A5",
   "NO contact only. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   211,
   "08 External wiring",
   "E11",
   "Steam button NO",
   "TB1 / A7",
   "NO contact only. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   212,
   "08 External wiring",
   "E12",
   "Power button switch common",
   "L− / GND rail",
   "Switch common is independent of LED−. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   213,
   "08 External wiring",
   "E13",
   "Brew button switch common",
   "L− / GND rail",
   "Use an individual ground wire in this checklist; a properly sized common harness junction is electrically equivalent. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   214,
   "08 External wiring",
   "E14",
   "Steam button switch common",
   "L− / GND rail",
   "Switch common only, not LED−. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   215,
   "08 External wiring",
   "E15",
   "TB3 / J17",
   "Relay module IN1",
   "CH1 controls the low-voltage input of the system power SSR. U7 also drives IN4 for accessories. Leave the contact side disconnected on the bench."
  ],
  [
   216,
   "08 External wiring",
   "E16",
   "TB3 / J17",
   "Relay module IN4",
   "Tank-light control. Use a rated external splice if TB3 cannot securely clamp both wires. Do not double-stuff the board hole. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   217,
   "08 External wiring",
   "E17",
   "TB3 / J19",
   "Relay module IN2",
   "Brew control via U8. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   218,
   "08 External wiring",
   "E18",
   "TB3 / J21",
   "Relay module IN3",
   "Steam control via U9. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   219,
   "08 External wiring",
   "E19",
   "L+ / 5V rail",
   "Relay module 5V supply terminal",
   "Use the module’s documented 5V supply configuration; do not guess VCC/JD-VCC jumper arrangements. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   220,
   "08 External wiring",
   "E20",
   "R− / GND rail",
   "Relay module GND",
   "Common low-voltage return. No relay load-contact wiring in this step. Route and label now; leave external supply and loads disconnected until the test steps."
  ],
  [
   221,
   "08 External wiring",
   "Relay CH1",
   "Channel 1 selector",
   "LOW trigger",
   "With all power removed, set this channel to LOW trigger per the module markings. ESP HIGH lights its optocoupler, which pulls relay IN LOW. Firmware RELAY_ACTIVE_HIGH remains true."
  ],
  [
   222,
   "08 External wiring",
   "Relay CH2",
   "Channel 2 selector",
   "LOW trigger",
   "With all power removed, set this channel to LOW trigger per the module markings. ESP HIGH lights its optocoupler, which pulls relay IN LOW. Firmware RELAY_ACTIVE_HIGH remains true."
  ],
  [
   223,
   "08 External wiring",
   "Relay CH3",
   "Channel 3 selector",
   "LOW trigger",
   "With all power removed, set this channel to LOW trigger per the module markings. ESP HIGH lights its optocoupler, which pulls relay IN LOW. Firmware RELAY_ACTIVE_HIGH remains true."
  ],
  [
   224,
   "08 External wiring",
   "Relay CH4",
   "Channel 4 selector",
   "LOW trigger",
   "With all power removed, set this channel to LOW trigger per the module markings. ESP HIGH lights its optocoupler, which pulls relay IN LOW. Firmware RELAY_ACTIVE_HIGH remains true."
  ],
  [
   225,
   "09 Bench power",
   "HOLD: isolation",
   "",
   "",
   "Recheck: machine unplugged, relay COM/NO/NC load wires disconnected/isolated, XIAO removed, USB absent. Use a regulated current-limited low-voltage supply for these checks."
  ],
  [
   226,
   "09 Bench power",
   "5V only",
   "L+ / 5V rail",
   "GND",
   "Apply only the external 5V supply. Measure actual voltage and polarity at the rail and A30, and confirm no unexpected 5V on A28/3V3. Remove power immediately if a rail is wrong or a part warms."
  ],
  [
   227,
   "09 Bench power",
   "Relay OFF test",
   "IN1 / IN4 / IN2 / IN3",
   "Relay GND",
   "With XIAO still absent, verify all four relay coils remain OFF. Measure collector inputs HIGH, near the module’s 5V supply. Investigate any relay click before continuing."
  ],
  [
   228,
   "09 Bench power",
   "Install XIAO",
   "D24:D30 + H24:H30",
   "USB toward row 30",
   "Remove 5V power and wait for capacitors to discharge. Verify header orientation, then insert the XIAO. Do not connect USB and external 5V together for this procedure."
  ],
  [
   229,
   "09 Bench power",
   "HOLD: matched build",
   "D10 / D7 / D8",
   "GPIO18 / GPIO17 / GPIO19",
   "Before powering the assembled board, verify a separately reviewed matching firmware is installed: button D0/D1/D2, LED D3/D4/D5, relay D10/D7/D8; both ACTIVE_HIGH flags true. "
  ],
  [
   230,
   "09 Bench power",
   "3V3 check",
   "R+ / A28 / C23",
   "GND",
   "With matched firmware and relay loads disconnected, power from external 5V. Measure approx. 3.3V on the 3V3 rail. Confirm capacitor polarity and no heating."
  ],
  [
   231,
   "10 Input tests",
   "Power",
   "J30",
   "D0",
   "Measure against GND: released input near 3.3V; held button near 0V. Verify the commanded state changes once per press. Keep relay load contacts disconnected."
  ],
  [
   232,
   "10 Input tests",
   "Brew",
   "J29",
   "D1",
   "Measure against GND: released input near 3.3V; held button near 0V. Verify the commanded state changes once per press. Keep relay load contacts disconnected."
  ],
  [
   233,
   "10 Input tests",
   "Steam",
   "J28",
   "D2",
   "Measure against GND: released input near 3.3V; held button near 0V. Verify the commanded state changes once per press. Keep relay load contacts disconnected."
  ],
  [
   234,
   "11 Output tests",
   "Power LED",
   "J10",
   "Its LED−",
   "Command this LED OFF/ON through the matched firmware controls. Verify reliable OFF and normal brightness ON. LED+ remains at 5V; only LED− is switched."
  ],
  [
   235,
   "11 Output tests",
   "Brew LED",
   "J12",
   "Its LED−",
   "Command this LED OFF/ON through the matched firmware controls. Verify reliable OFF and normal brightness ON. LED+ remains at 5V; only LED− is switched."
  ],
  [
   236,
   "11 Output tests",
   "Steam LED",
   "J14",
   "Its LED−",
   "Command this LED OFF/ON through the matched firmware controls. Verify reliable OFF and normal brightness ON. LED+ remains at 5V; only LED− is switched."
  ],
  [
   237,
   "11 Output tests",
   "Power + light",
   "D10",
   "J17 → IN1 + IN4",
   "With relay load contacts disconnected, command OFF then ON. OFF: relay(s) released; ON: relay(s) engaged and collector LOW. For power test both relay inputs together. Record output and input voltages; stop if unreliable."
  ],
  [
   238,
   "11 Output tests",
   "Brew",
   "D7",
   "J19 → IN2",
   "With relay load contacts disconnected, command OFF then ON. OFF: relay(s) released; ON: relay(s) engaged and collector LOW. For power test both relay inputs together. Record output and input voltages; stop if unreliable."
  ],
  [
   239,
   "11 Output tests",
   "Steam",
   "D8",
   "J21 → IN3",
   "With relay load contacts disconnected, command OFF then ON. OFF: relay(s) released; ON: relay(s) engaged and collector LOW. For power test both relay inputs together. Record output and input voltages; stop if unreliable."
  ],
  [
   240,
   "11 Output tests",
   "Cold-start test",
   "5V removed / restored",
   "All four relay channels",
   "With no load contacts connected, repeat full power removal/restoration several times, allowing discharge between trials. No relay should engage until commanded. Watch power and tank-light channels together."
  ],
  [
   241,
   "11 Output tests",
   "Reset test",
   "XIAO reset",
   "All relay channels",
   "With load contacts disconnected, verify reset leaves relay outputs OFF and LEDs reflect the restarted panel. If any unwanted activation occurs, stop; optocouplers alone do not block actively driven boot pulses."
  ],
  [
   242,
   "11 Output tests",
   "Control checks",
   "Buttons / web / Alexa",
   "Matched firmware",
   "Verify normal power, brew and steam toggles, mutual exclusion, manual OFF and existing auto-off/steam timer behavior. These are unloaded bench checks, not proof of machine integration."
  ],
  [
   243,
   "12 Installation",
   "HOLD: release",
   "",
   "",
   "Do not install until dry-fit, LED drive, dual-relay drive, voltage, cold-start and reset checks pass, and matching firmware is confirmed. Resolve every Hold status first."
  ],
  [
   244,
   "12 Installation",
   "Secure board",
   "Mounts / insulation",
   "Cable strain relief",
   "Remove all power. Secure board without shorting its underside; sleeve wires and provide strain relief. Keep the external mains supply and machine mains wiring appropriately separated."
  ],
  [
   245,
   "12 Installation",
   "Reconnect loads",
   "Existing verified load harness",
   "Relay COM/NO/NC",
   "With power disconnected, have a qualified technician verify the exact machine harness and install the load connections after all bench checks pass."
  ],
  [
   246,
   "12 Installation",
   "Supervised power-on",
   "Physical power button",
   "Machine + tank light",
   "Verify the machine and light start only on command; Gaggimate heating starts as intended. Keep a manual shutdown available."
  ],
  [
   247,
   "12 Installation",
   "Supervised shot",
   "Brew button",
   "Shot completion",
   "Verify start/stop, then automatic brew-relay and LED release after a completed shot with valid telemetry. Do not assume bench tests proved this behavior."
  ],
  [
   248,
   "12 Installation",
   "Steam + shutdown",
   "Steam button / power OFF",
   "Machine",
   "Verify steam toggle, configured steam timeout, power OFF, panel auto-off and maintenance behavior. Record the tested firmware version and any limitations."
  ]
 ],
 "units": [
  {
   "id": "U1",
   "row": 2,
   "function": "Power button",
   "pins": [
    "E2",
    "E3",
    "F3",
    "F2"
   ]
  },
  {
   "id": "U2",
   "row": 4,
   "function": "Brew button",
   "pins": [
    "E4",
    "E5",
    "F5",
    "F4"
   ]
  },
  {
   "id": "U3",
   "row": 6,
   "function": "Steam button",
   "pins": [
    "E6",
    "E7",
    "F7",
    "F6"
   ]
  },
  {
   "id": "U4",
   "row": 10,
   "function": "Power LED",
   "pins": [
    "E10",
    "E11",
    "F11",
    "F10"
   ]
  },
  {
   "id": "U5",
   "row": 12,
   "function": "Brew LED",
   "pins": [
    "E12",
    "E13",
    "F13",
    "F12"
   ]
  },
  {
   "id": "U6",
   "row": 14,
   "function": "Steam LED",
   "pins": [
    "E14",
    "E15",
    "F15",
    "F14"
   ]
  },
  {
   "id": "U7",
   "row": 17,
   "function": "Power relay",
   "pins": [
    "E17",
    "E18",
    "F18",
    "F17"
   ]
  },
  {
   "id": "U8",
   "row": 19,
   "function": "Brew relay",
   "pins": [
    "E19",
    "E20",
    "F20",
    "F19"
   ]
  },
  {
   "id": "U9",
   "row": 21,
   "function": "Steam relay",
   "pins": [
    "E21",
    "E22",
    "F22",
    "F21"
   ]
  }
 ],
 "parts": [
  {
   "id": "R1",
   "kind": "680 ohm",
   "a": "B2",
   "b": "5V",
   "extra": ""
  },
  {
   "id": "R2",
   "kind": "10k ohm",
   "a": "I2",
   "b": "3V3",
   "extra": ""
  },
  {
   "id": "R3",
   "kind": "1k ohm",
   "a": "G2",
   "b": "G1",
   "extra": "Use an insulated extension; connect only the two named holes."
  },
  {
   "id": "D1",
   "kind": "1N4148",
   "a": "C2",
   "b": "C3",
   "extra": "STRIPE at C2; unstriped end at C3. Stand upright."
  },
  {
   "id": "C1",
   "kind": "100nF ceramic",
   "a": "J1",
   "b": "GND",
   "extra": "Either way round. Sleeve any extended leads."
  },
  {
   "id": "R4",
   "kind": "680 ohm",
   "a": "B4",
   "b": "5V",
   "extra": ""
  },
  {
   "id": "R5",
   "kind": "10k ohm",
   "a": "I4",
   "b": "3V3",
   "extra": ""
  },
  {
   "id": "R6",
   "kind": "1k ohm",
   "a": "G4",
   "b": "G8",
   "extra": "Use an insulated extension; connect only the two named holes."
  },
  {
   "id": "D2",
   "kind": "1N4148",
   "a": "C4",
   "b": "C5",
   "extra": "STRIPE at C4; unstriped end at C5. Stand upright."
  },
  {
   "id": "C2",
   "kind": "100nF ceramic",
   "a": "J8",
   "b": "GND",
   "extra": "Either way round. Sleeve any extended leads."
  },
  {
   "id": "R7",
   "kind": "680 ohm",
   "a": "B6",
   "b": "5V",
   "extra": ""
  },
  {
   "id": "R8",
   "kind": "10k ohm",
   "a": "I6",
   "b": "3V3",
   "extra": ""
  },
  {
   "id": "R9",
   "kind": "1k ohm",
   "a": "G6",
   "b": "G16",
   "extra": "Use an insulated extension; connect only the two named holes."
  },
  {
   "id": "D3",
   "kind": "1N4148",
   "a": "C6",
   "b": "C7",
   "extra": "STRIPE at C6; unstriped end at C7. Stand upright."
  },
  {
   "id": "C3",
   "kind": "100nF ceramic",
   "a": "J16",
   "b": "GND",
   "extra": "Either way round. Sleeve any extended leads."
  },
  {
   "id": "R10",
   "kind": "330 ohm",
   "a": "B10",
   "b": "J27",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R11",
   "kind": "47k ohm",
   "a": "C10",
   "b": "C11",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R12",
   "kind": "330 ohm",
   "a": "B12",
   "b": "J26",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R13",
   "kind": "47k ohm",
   "a": "C12",
   "b": "C13",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R14",
   "kind": "330 ohm",
   "a": "B14",
   "b": "J25",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R15",
   "kind": "47k ohm",
   "a": "C14",
   "b": "C15",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R16",
   "kind": "330 ohm",
   "a": "B17",
   "b": "A27",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R17",
   "kind": "47k ohm",
   "a": "C17",
   "b": "C18",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R18",
   "kind": "330 ohm",
   "a": "B19",
   "b": "A24",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R19",
   "kind": "47k ohm",
   "a": "C19",
   "b": "C20",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R20",
   "kind": "330 ohm",
   "a": "B21",
   "b": "A25",
   "extra": "Stand upright at B hole; insulated wire from free lead to XIAO pad."
  },
  {
   "id": "R21",
   "kind": "47k ohm",
   "a": "C21",
   "b": "C22",
   "extra": "Stand upright; never bridge the resistor with solder."
  },
  {
   "id": "R22",
   "kind": "10k ohm",
   "a": "I17",
   "b": "5V",
   "extra": "Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  },
  {
   "id": "R23",
   "kind": "10k ohm",
   "a": "I19",
   "b": "5V",
   "extra": "Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  },
  {
   "id": "R24",
   "kind": "10k ohm",
   "a": "I21",
   "b": "5V",
   "extra": "Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin."
  },
  {
   "id": "C4",
   "kind": "100uF electrolytic (16V or 25V)",
   "a": "A9",
   "b": "GND",
   "extra": "POSITIVE lead at A9. NEGATIVE striped lead to GND via sleeved extension."
  },
  {
   "id": "C5",
   "kind": "100nF ceramic (50V)",
   "a": "B9",
   "b": "GND",
   "extra": "Either way round. Other lead reaches GND using sleeved extension."
  },
  {
   "id": "C6",
   "kind": "10uF electrolytic (16V or 25V)",
   "a": "A23",
   "b": "GND",
   "extra": "POSITIVE lead at A23. NEGATIVE striped lead to GND via sleeved extension."
  },
  {
   "id": "C7",
   "kind": "100nF ceramic (50V)",
   "a": "B23",
   "b": "GND",
   "extra": "Either way round. Other lead reaches GND using sleeved extension."
  }
 ],
 "holes": [
  [
   "A1",
   "Leave empty; copper still connects to the other holes listed.",
   "B1, C1, D1, E1"
  ],
  [
   "A2",
   "Leave empty; copper still connects to the other holes listed.",
   "B2, C2, D2, E2"
  ],
  [
   "A3",
   "Button NO terminal: Power. Switch common goes to GND rail.",
   "B3, C3, D3, E3"
  ],
  [
   "A4",
   "Leave empty; copper still connects to the other holes listed.",
   "B4, C4, D4, E4"
  ],
  [
   "A5",
   "Button NO terminal: Brew. Switch common goes to GND rail.",
   "B5, C5, D5, E5"
  ],
  [
   "A6",
   "Leave empty; copper still connects to the other holes listed.",
   "B6, C6, D6, E6"
  ],
  [
   "A7",
   "Button NO terminal: Steam. Switch common goes to GND rail.",
   "B7, C7, D7, E7"
  ],
  [
   "A8",
   "Leave empty; copper still connects to the other holes listed.",
   "B8, C8, D8, E8"
  ],
  [
   "A9",
   "C4: 100uF electrolytic (16V or 25V); other lead to GND. POSITIVE lead at A9. NEGATIVE striped lead to GND via sleeved extension.",
   "B9, C9, D9, E9"
  ],
  [
   "A10",
   "Leave empty; copper still connects to the other holes listed.",
   "B10, C10, D10, E10"
  ],
  [
   "A11",
   "Leave empty; copper still connects to the other holes listed.",
   "B11, C11, D11, E11"
  ],
  [
   "A12",
   "Leave empty; copper still connects to the other holes listed.",
   "B12, C12, D12, E12"
  ],
  [
   "A13",
   "Leave empty; copper still connects to the other holes listed.",
   "B13, C13, D13, E13"
  ],
  [
   "A14",
   "Leave empty; copper still connects to the other holes listed.",
   "B14, C14, D14, E14"
  ],
  [
   "A15",
   "Leave empty; copper still connects to the other holes listed.",
   "B15, C15, D15, E15"
  ],
  [
   "A16",
   "Leave empty; copper still connects to the other holes listed.",
   "B16, C16, D16, E16"
  ],
  [
   "A17",
   "Leave empty; copper still connects to the other holes listed.",
   "B17, C17, D17, E17"
  ],
  [
   "A18",
   "Leave empty; copper still connects to the other holes listed.",
   "B18, C18, D18, E18"
  ],
  [
   "A19",
   "Leave empty; copper still connects to the other holes listed.",
   "B19, C19, D19, E19"
  ],
  [
   "A20",
   "Leave empty; copper still connects to the other holes listed.",
   "B20, C20, D20, E20"
  ],
  [
   "A21",
   "Leave empty; copper still connects to the other holes listed.",
   "B21, C21, D21, E21"
  ],
  [
   "A22",
   "Leave empty; copper still connects to the other holes listed.",
   "B22, C22, D22, E22"
  ],
  [
   "A23",
   "C6: 10uF electrolytic (16V or 25V); other lead to GND. POSITIVE lead at A23. NEGATIVE striped lead to GND via sleeved extension.",
   "B23, C23, D23, E23"
  ],
  [
   "A24",
   "R18: 330 ohm; other lead to B19. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "B24, C24, D24, E24"
  ],
  [
   "A25",
   "R20: 330 ohm; other lead to B21. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "B25, C25, D25, E25"
  ],
  [
   "A26",
   "Leave empty; copper still connects to the other holes listed.",
   "B26, C26, D26, E26"
  ],
  [
   "A27",
   "R16: 330 ohm; other lead to B17. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "B27, C27, D27, E27"
  ],
  [
   "A28",
   "Insulated wire to 3V3.",
   "B28, C28, D28, E28"
  ],
  [
   "A29",
   "Insulated wire to GND.",
   "B29, C29, D29, E29"
  ],
  [
   "A30",
   "Insulated wire to 5V.",
   "B30, C30, D30, E30"
  ],
  [
   "B1",
   "Leave empty; copper still connects to the other holes listed.",
   "A1, C1, D1, E1"
  ],
  [
   "B2",
   "R1: 680 ohm; other lead to 5V. ",
   "A2, C2, D2, E2"
  ],
  [
   "B3",
   "Leave empty; copper still connects to the other holes listed.",
   "A3, C3, D3, E3"
  ],
  [
   "B4",
   "R4: 680 ohm; other lead to 5V. ",
   "A4, C4, D4, E4"
  ],
  [
   "B5",
   "Leave empty; copper still connects to the other holes listed.",
   "A5, C5, D5, E5"
  ],
  [
   "B6",
   "R7: 680 ohm; other lead to 5V. ",
   "A6, C6, D6, E6"
  ],
  [
   "B7",
   "Leave empty; copper still connects to the other holes listed.",
   "A7, C7, D7, E7"
  ],
  [
   "B8",
   "Leave empty; copper still connects to the other holes listed.",
   "A8, C8, D8, E8"
  ],
  [
   "B9",
   "C5: 100nF ceramic (50V); other lead to GND. Either way round. Other lead reaches GND using sleeved extension.",
   "A9, C9, D9, E9"
  ],
  [
   "B10",
   "R10: 330 ohm; other lead to J27. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A10, C10, D10, E10"
  ],
  [
   "B11",
   "Insulated wire to GND.",
   "A11, C11, D11, E11"
  ],
  [
   "B12",
   "R12: 330 ohm; other lead to J26. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A12, C12, D12, E12"
  ],
  [
   "B13",
   "Insulated wire to GND.",
   "A13, C13, D13, E13"
  ],
  [
   "B14",
   "R14: 330 ohm; other lead to J25. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A14, C14, D14, E14"
  ],
  [
   "B15",
   "Insulated wire to GND.",
   "A15, C15, D15, E15"
  ],
  [
   "B16",
   "Leave empty; copper still connects to the other holes listed.",
   "A16, C16, D16, E16"
  ],
  [
   "B17",
   "R16: 330 ohm; other lead to A27. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A17, C17, D17, E17"
  ],
  [
   "B18",
   "Insulated wire to GND.",
   "A18, C18, D18, E18"
  ],
  [
   "B19",
   "R18: 330 ohm; other lead to A24. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A19, C19, D19, E19"
  ],
  [
   "B20",
   "Insulated wire to GND.",
   "A20, C20, D20, E20"
  ],
  [
   "B21",
   "R20: 330 ohm; other lead to A25. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "A21, C21, D21, E21"
  ],
  [
   "B22",
   "Insulated wire to GND.",
   "A22, C22, D22, E22"
  ],
  [
   "B23",
   "C7: 100nF ceramic (50V); other lead to GND. Either way round. Other lead reaches GND using sleeved extension.",
   "A23, C23, D23, E23"
  ],
  [
   "B24",
   "Leave empty; copper still connects to the other holes listed.",
   "A24, C24, D24, E24"
  ],
  [
   "B25",
   "Leave empty; copper still connects to the other holes listed.",
   "A25, C25, D25, E25"
  ],
  [
   "B26",
   "Leave empty; copper still connects to the other holes listed.",
   "A26, C26, D26, E26"
  ],
  [
   "B27",
   "Leave empty; copper still connects to the other holes listed.",
   "A27, C27, D27, E27"
  ],
  [
   "B28",
   "Leave empty; copper still connects to the other holes listed.",
   "A28, C28, D28, E28"
  ],
  [
   "B29",
   "Leave empty; copper still connects to the other holes listed.",
   "A29, C29, D29, E29"
  ],
  [
   "B30",
   "Leave empty; copper still connects to the other holes listed.",
   "A30, C30, D30, E30"
  ],
  [
   "C1",
   "Leave empty; copper still connects to the other holes listed.",
   "A1, B1, D1, E1"
  ],
  [
   "C2",
   "D1: 1N4148; other lead to C3. STRIPE at C2; unstriped end at C3. Stand upright.",
   "A2, B2, D2, E2"
  ],
  [
   "C3",
   "D1: 1N4148; other lead to C2. STRIPE at C2; unstriped end at C3. Stand upright.",
   "A3, B3, D3, E3"
  ],
  [
   "C4",
   "D2: 1N4148; other lead to C5. STRIPE at C4; unstriped end at C5. Stand upright.",
   "A4, B4, D4, E4"
  ],
  [
   "C5",
   "D2: 1N4148; other lead to C4. STRIPE at C4; unstriped end at C5. Stand upright.",
   "A5, B5, D5, E5"
  ],
  [
   "C6",
   "D3: 1N4148; other lead to C7. STRIPE at C6; unstriped end at C7. Stand upright.",
   "A6, B6, D6, E6"
  ],
  [
   "C7",
   "D3: 1N4148; other lead to C6. STRIPE at C6; unstriped end at C7. Stand upright.",
   "A7, B7, D7, E7"
  ],
  [
   "C8",
   "Leave empty; copper still connects to the other holes listed.",
   "A8, B8, D8, E8"
  ],
  [
   "C9",
   "Insulated wire to 5V.",
   "A9, B9, D9, E9"
  ],
  [
   "C10",
   "R11: 47k ohm; other lead to C11. Stand upright; never bridge the resistor with solder.",
   "A10, B10, D10, E10"
  ],
  [
   "C11",
   "R11: 47k ohm; other lead to C10. Stand upright; never bridge the resistor with solder.",
   "A11, B11, D11, E11"
  ],
  [
   "C12",
   "R13: 47k ohm; other lead to C13. Stand upright; never bridge the resistor with solder.",
   "A12, B12, D12, E12"
  ],
  [
   "C13",
   "R13: 47k ohm; other lead to C12. Stand upright; never bridge the resistor with solder.",
   "A13, B13, D13, E13"
  ],
  [
   "C14",
   "R15: 47k ohm; other lead to C15. Stand upright; never bridge the resistor with solder.",
   "A14, B14, D14, E14"
  ],
  [
   "C15",
   "R15: 47k ohm; other lead to C14. Stand upright; never bridge the resistor with solder.",
   "A15, B15, D15, E15"
  ],
  [
   "C16",
   "Leave empty; copper still connects to the other holes listed.",
   "A16, B16, D16, E16"
  ],
  [
   "C17",
   "R17: 47k ohm; other lead to C18. Stand upright; never bridge the resistor with solder.",
   "A17, B17, D17, E17"
  ],
  [
   "C18",
   "R17: 47k ohm; other lead to C17. Stand upright; never bridge the resistor with solder.",
   "A18, B18, D18, E18"
  ],
  [
   "C19",
   "R19: 47k ohm; other lead to C20. Stand upright; never bridge the resistor with solder.",
   "A19, B19, D19, E19"
  ],
  [
   "C20",
   "R19: 47k ohm; other lead to C19. Stand upright; never bridge the resistor with solder.",
   "A20, B20, D20, E20"
  ],
  [
   "C21",
   "R21: 47k ohm; other lead to C22. Stand upright; never bridge the resistor with solder.",
   "A21, B21, D21, E21"
  ],
  [
   "C22",
   "R21: 47k ohm; other lead to C21. Stand upright; never bridge the resistor with solder.",
   "A22, B22, D22, E22"
  ],
  [
   "C23",
   "Insulated wire to 3V3.",
   "A23, B23, D23, E23"
  ],
  [
   "C24",
   "Leave empty; copper still connects to the other holes listed.",
   "A24, B24, D24, E24"
  ],
  [
   "C25",
   "Leave empty; copper still connects to the other holes listed.",
   "A25, B25, D25, E25"
  ],
  [
   "C26",
   "Leave empty; copper still connects to the other holes listed.",
   "A26, B26, D26, E26"
  ],
  [
   "C27",
   "Leave empty; copper still connects to the other holes listed.",
   "A27, B27, D27, E27"
  ],
  [
   "C28",
   "Leave empty; copper still connects to the other holes listed.",
   "A28, B28, D28, E28"
  ],
  [
   "C29",
   "Leave empty; copper still connects to the other holes listed.",
   "A29, B29, D29, E29"
  ],
  [
   "C30",
   "Leave empty; copper still connects to the other holes listed.",
   "A30, B30, D30, E30"
  ],
  [
   "D1",
   "Leave empty; copper still connects to the other holes listed.",
   "A1, B1, C1, E1"
  ],
  [
   "D2",
   "Leave empty; copper still connects to the other holes listed.",
   "A2, B2, C2, E2"
  ],
  [
   "D3",
   "Leave empty; copper still connects to the other holes listed.",
   "A3, B3, C3, E3"
  ],
  [
   "D4",
   "Leave empty; copper still connects to the other holes listed.",
   "A4, B4, C4, E4"
  ],
  [
   "D5",
   "Leave empty; copper still connects to the other holes listed.",
   "A5, B5, C5, E5"
  ],
  [
   "D6",
   "Leave empty; copper still connects to the other holes listed.",
   "A6, B6, C6, E6"
  ],
  [
   "D7",
   "Leave empty; copper still connects to the other holes listed.",
   "A7, B7, C7, E7"
  ],
  [
   "D8",
   "Leave empty; copper still connects to the other holes listed.",
   "A8, B8, C8, E8"
  ],
  [
   "D9",
   "Leave empty; copper still connects to the other holes listed.",
   "A9, B9, C9, E9"
  ],
  [
   "D10",
   "Leave empty; copper still connects to the other holes listed.",
   "A10, B10, C10, E10"
  ],
  [
   "D11",
   "Leave empty; copper still connects to the other holes listed.",
   "A11, B11, C11, E11"
  ],
  [
   "D12",
   "Leave empty; copper still connects to the other holes listed.",
   "A12, B12, C12, E12"
  ],
  [
   "D13",
   "Leave empty; copper still connects to the other holes listed.",
   "A13, B13, C13, E13"
  ],
  [
   "D14",
   "Leave empty; copper still connects to the other holes listed.",
   "A14, B14, C14, E14"
  ],
  [
   "D15",
   "Leave empty; copper still connects to the other holes listed.",
   "A15, B15, C15, E15"
  ],
  [
   "D16",
   "Leave empty; copper still connects to the other holes listed.",
   "A16, B16, C16, E16"
  ],
  [
   "D17",
   "Leave empty; copper still connects to the other holes listed.",
   "A17, B17, C17, E17"
  ],
  [
   "D18",
   "Leave empty; copper still connects to the other holes listed.",
   "A18, B18, C18, E18"
  ],
  [
   "D19",
   "Leave empty; copper still connects to the other holes listed.",
   "A19, B19, C19, E19"
  ],
  [
   "D20",
   "Leave empty; copper still connects to the other holes listed.",
   "A20, B20, C20, E20"
  ],
  [
   "D21",
   "Leave empty; copper still connects to the other holes listed.",
   "A21, B21, C21, E21"
  ],
  [
   "D22",
   "Leave empty; copper still connects to the other holes listed.",
   "A22, B22, C22, E22"
  ],
  [
   "D23",
   "Leave empty; copper still connects to the other holes listed.",
   "A23, B23, C23, E23"
  ],
  [
   "D24",
   "Female header socket: XIAO D7. USB faces row 30.",
   "A24, B24, C24, E24"
  ],
  [
   "D25",
   "Female header socket: XIAO D8. USB faces row 30.",
   "A25, B25, C25, E25"
  ],
  [
   "D26",
   "Female header socket: XIAO D9. USB faces row 30.",
   "A26, B26, C26, E26"
  ],
  [
   "D27",
   "Female header socket: XIAO D10. USB faces row 30.",
   "A27, B27, C27, E27"
  ],
  [
   "D28",
   "Female header socket: XIAO 3V3. USB faces row 30.",
   "A28, B28, C28, E28"
  ],
  [
   "D29",
   "Female header socket: XIAO GND. USB faces row 30.",
   "A29, B29, C29, E29"
  ],
  [
   "D30",
   "Female header socket: XIAO 5V. USB faces row 30.",
   "A30, B30, C30, E30"
  ],
  [
   "E1",
   "Leave empty; copper still connects to the other holes listed.",
   "A1, B1, C1, D1"
  ],
  [
   "E2",
   "U1 PC817C pin 1 (anode), Power button.",
   "A2, B2, C2, D2"
  ],
  [
   "E3",
   "U1 PC817C pin 2 (cathode), Power button.",
   "A3, B3, C3, D3"
  ],
  [
   "E4",
   "U2 PC817C pin 1 (anode), Brew button.",
   "A4, B4, C4, D4"
  ],
  [
   "E5",
   "U2 PC817C pin 2 (cathode), Brew button.",
   "A5, B5, C5, D5"
  ],
  [
   "E6",
   "U3 PC817C pin 1 (anode), Steam button.",
   "A6, B6, C6, D6"
  ],
  [
   "E7",
   "U3 PC817C pin 2 (cathode), Steam button.",
   "A7, B7, C7, D7"
  ],
  [
   "E8",
   "Leave empty; copper still connects to the other holes listed.",
   "A8, B8, C8, D8"
  ],
  [
   "E9",
   "Leave empty; copper still connects to the other holes listed.",
   "A9, B9, C9, D9"
  ],
  [
   "E10",
   "U4 PC817C pin 1 (anode), Power LED.",
   "A10, B10, C10, D10"
  ],
  [
   "E11",
   "U4 PC817C pin 2 (cathode), Power LED.",
   "A11, B11, C11, D11"
  ],
  [
   "E12",
   "U5 PC817C pin 1 (anode), Brew LED.",
   "A12, B12, C12, D12"
  ],
  [
   "E13",
   "U5 PC817C pin 2 (cathode), Brew LED.",
   "A13, B13, C13, D13"
  ],
  [
   "E14",
   "U6 PC817C pin 1 (anode), Steam LED.",
   "A14, B14, C14, D14"
  ],
  [
   "E15",
   "U6 PC817C pin 2 (cathode), Steam LED.",
   "A15, B15, C15, D15"
  ],
  [
   "E16",
   "Leave empty; copper still connects to the other holes listed.",
   "A16, B16, C16, D16"
  ],
  [
   "E17",
   "U7 PC817C pin 1 (anode), Power relay.",
   "A17, B17, C17, D17"
  ],
  [
   "E18",
   "U7 PC817C pin 2 (cathode), Power relay.",
   "A18, B18, C18, D18"
  ],
  [
   "E19",
   "U8 PC817C pin 1 (anode), Brew relay.",
   "A19, B19, C19, D19"
  ],
  [
   "E20",
   "U8 PC817C pin 2 (cathode), Brew relay.",
   "A20, B20, C20, D20"
  ],
  [
   "E21",
   "U9 PC817C pin 1 (anode), Steam relay.",
   "A21, B21, C21, D21"
  ],
  [
   "E22",
   "U9 PC817C pin 2 (cathode), Steam relay.",
   "A22, B22, C22, D22"
  ],
  [
   "E23",
   "Leave empty; copper still connects to the other holes listed.",
   "A23, B23, C23, D23"
  ],
  [
   "E24",
   "Leave empty; copper still connects to the other holes listed.",
   "A24, B24, C24, D24"
  ],
  [
   "E25",
   "Leave empty; copper still connects to the other holes listed.",
   "A25, B25, C25, D25"
  ],
  [
   "E26",
   "Leave empty; copper still connects to the other holes listed.",
   "A26, B26, C26, D26"
  ],
  [
   "E27",
   "Leave empty; copper still connects to the other holes listed.",
   "A27, B27, C27, D27"
  ],
  [
   "E28",
   "Leave empty; copper still connects to the other holes listed.",
   "A28, B28, C28, D28"
  ],
  [
   "E29",
   "Leave empty; copper still connects to the other holes listed.",
   "A29, B29, C29, D29"
  ],
  [
   "E30",
   "Leave empty; copper still connects to the other holes listed.",
   "A30, B30, C30, D30"
  ],
  [
   "F1",
   "Leave empty; copper still connects to the other holes listed.",
   "G1, H1, I1, J1"
  ],
  [
   "F2",
   "U1 PC817C pin 4 (collector), Power button.",
   "G2, H2, I2, J2"
  ],
  [
   "F3",
   "U1 PC817C pin 3 (emitter), Power button.",
   "G3, H3, I3, J3"
  ],
  [
   "F4",
   "U2 PC817C pin 4 (collector), Brew button.",
   "G4, H4, I4, J4"
  ],
  [
   "F5",
   "U2 PC817C pin 3 (emitter), Brew button.",
   "G5, H5, I5, J5"
  ],
  [
   "F6",
   "U3 PC817C pin 4 (collector), Steam button.",
   "G6, H6, I6, J6"
  ],
  [
   "F7",
   "U3 PC817C pin 3 (emitter), Steam button.",
   "G7, H7, I7, J7"
  ],
  [
   "F8",
   "Leave empty; copper still connects to the other holes listed.",
   "G8, H8, I8, J8"
  ],
  [
   "F9",
   "Leave empty; copper still connects to the other holes listed.",
   "G9, H9, I9, J9"
  ],
  [
   "F10",
   "U4 PC817C pin 4 (collector), Power LED.",
   "G10, H10, I10, J10"
  ],
  [
   "F11",
   "U4 PC817C pin 3 (emitter), Power LED.",
   "G11, H11, I11, J11"
  ],
  [
   "F12",
   "U5 PC817C pin 4 (collector), Brew LED.",
   "G12, H12, I12, J12"
  ],
  [
   "F13",
   "U5 PC817C pin 3 (emitter), Brew LED.",
   "G13, H13, I13, J13"
  ],
  [
   "F14",
   "U6 PC817C pin 4 (collector), Steam LED.",
   "G14, H14, I14, J14"
  ],
  [
   "F15",
   "U6 PC817C pin 3 (emitter), Steam LED.",
   "G15, H15, I15, J15"
  ],
  [
   "F16",
   "Leave empty; copper still connects to the other holes listed.",
   "G16, H16, I16, J16"
  ],
  [
   "F17",
   "U7 PC817C pin 4 (collector), Power relay.",
   "G17, H17, I17, J17"
  ],
  [
   "F18",
   "U7 PC817C pin 3 (emitter), Power relay.",
   "G18, H18, I18, J18"
  ],
  [
   "F19",
   "U8 PC817C pin 4 (collector), Brew relay.",
   "G19, H19, I19, J19"
  ],
  [
   "F20",
   "U8 PC817C pin 3 (emitter), Brew relay.",
   "G20, H20, I20, J20"
  ],
  [
   "F21",
   "U9 PC817C pin 4 (collector), Steam relay.",
   "G21, H21, I21, J21"
  ],
  [
   "F22",
   "U9 PC817C pin 3 (emitter), Steam relay.",
   "G22, H22, I22, J22"
  ],
  [
   "F23",
   "Leave empty; copper still connects to the other holes listed.",
   "G23, H23, I23, J23"
  ],
  [
   "F24",
   "Leave empty; copper still connects to the other holes listed.",
   "G24, H24, I24, J24"
  ],
  [
   "F25",
   "Leave empty; copper still connects to the other holes listed.",
   "G25, H25, I25, J25"
  ],
  [
   "F26",
   "Leave empty; copper still connects to the other holes listed.",
   "G26, H26, I26, J26"
  ],
  [
   "F27",
   "Leave empty; copper still connects to the other holes listed.",
   "G27, H27, I27, J27"
  ],
  [
   "F28",
   "Leave empty; copper still connects to the other holes listed.",
   "G28, H28, I28, J28"
  ],
  [
   "F29",
   "Leave empty; copper still connects to the other holes listed.",
   "G29, H29, I29, J29"
  ],
  [
   "F30",
   "Leave empty; copper still connects to the other holes listed.",
   "G30, H30, I30, J30"
  ],
  [
   "G1",
   "R3: 1k ohm; other lead to G2. Use an insulated extension; connect only the two named holes.",
   "F1, H1, I1, J1"
  ],
  [
   "G2",
   "R3: 1k ohm; other lead to G1. Use an insulated extension; connect only the two named holes.",
   "F2, H2, I2, J2"
  ],
  [
   "G3",
   "Leave empty; copper still connects to the other holes listed.",
   "F3, H3, I3, J3"
  ],
  [
   "G4",
   "R6: 1k ohm; other lead to G8. Use an insulated extension; connect only the two named holes.",
   "F4, H4, I4, J4"
  ],
  [
   "G5",
   "Leave empty; copper still connects to the other holes listed.",
   "F5, H5, I5, J5"
  ],
  [
   "G6",
   "R9: 1k ohm; other lead to G16. Use an insulated extension; connect only the two named holes.",
   "F6, H6, I6, J6"
  ],
  [
   "G7",
   "Leave empty; copper still connects to the other holes listed.",
   "F7, H7, I7, J7"
  ],
  [
   "G8",
   "R6: 1k ohm; other lead to G4. Use an insulated extension; connect only the two named holes.",
   "F8, H8, I8, J8"
  ],
  [
   "G9",
   "Leave empty; copper still connects to the other holes listed.",
   "F9, H9, I9, J9"
  ],
  [
   "G10",
   "Leave empty; copper still connects to the other holes listed.",
   "F10, H10, I10, J10"
  ],
  [
   "G11",
   "Leave empty; copper still connects to the other holes listed.",
   "F11, H11, I11, J11"
  ],
  [
   "G12",
   "Leave empty; copper still connects to the other holes listed.",
   "F12, H12, I12, J12"
  ],
  [
   "G13",
   "Leave empty; copper still connects to the other holes listed.",
   "F13, H13, I13, J13"
  ],
  [
   "G14",
   "Leave empty; copper still connects to the other holes listed.",
   "F14, H14, I14, J14"
  ],
  [
   "G15",
   "Leave empty; copper still connects to the other holes listed.",
   "F15, H15, I15, J15"
  ],
  [
   "G16",
   "R9: 1k ohm; other lead to G6. Use an insulated extension; connect only the two named holes.",
   "F16, H16, I16, J16"
  ],
  [
   "G17",
   "Leave empty; copper still connects to the other holes listed.",
   "F17, H17, I17, J17"
  ],
  [
   "G18",
   "Leave empty; copper still connects to the other holes listed.",
   "F18, H18, I18, J18"
  ],
  [
   "G19",
   "Leave empty; copper still connects to the other holes listed.",
   "F19, H19, I19, J19"
  ],
  [
   "G20",
   "Leave empty; copper still connects to the other holes listed.",
   "F20, H20, I20, J20"
  ],
  [
   "G21",
   "Leave empty; copper still connects to the other holes listed.",
   "F21, H21, I21, J21"
  ],
  [
   "G22",
   "Leave empty; copper still connects to the other holes listed.",
   "F22, H22, I22, J22"
  ],
  [
   "G23",
   "Leave empty; copper still connects to the other holes listed.",
   "F23, H23, I23, J23"
  ],
  [
   "G24",
   "Leave empty; copper still connects to the other holes listed.",
   "F24, H24, I24, J24"
  ],
  [
   "G25",
   "Leave empty; copper still connects to the other holes listed.",
   "F25, H25, I25, J25"
  ],
  [
   "G26",
   "Leave empty; copper still connects to the other holes listed.",
   "F26, H26, I26, J26"
  ],
  [
   "G27",
   "Leave empty; copper still connects to the other holes listed.",
   "F27, H27, I27, J27"
  ],
  [
   "G28",
   "Leave empty; copper still connects to the other holes listed.",
   "F28, H28, I28, J28"
  ],
  [
   "G29",
   "Leave empty; copper still connects to the other holes listed.",
   "F29, H29, I29, J29"
  ],
  [
   "G30",
   "Leave empty; copper still connects to the other holes listed.",
   "F30, H30, I30, J30"
  ],
  [
   "H1",
   "Leave empty; copper still connects to the other holes listed.",
   "F1, G1, I1, J1"
  ],
  [
   "H2",
   "Leave empty; copper still connects to the other holes listed.",
   "F2, G2, I2, J2"
  ],
  [
   "H3",
   "Leave empty; copper still connects to the other holes listed.",
   "F3, G3, I3, J3"
  ],
  [
   "H4",
   "Leave empty; copper still connects to the other holes listed.",
   "F4, G4, I4, J4"
  ],
  [
   "H5",
   "Leave empty; copper still connects to the other holes listed.",
   "F5, G5, I5, J5"
  ],
  [
   "H6",
   "Leave empty; copper still connects to the other holes listed.",
   "F6, G6, I6, J6"
  ],
  [
   "H7",
   "Leave empty; copper still connects to the other holes listed.",
   "F7, G7, I7, J7"
  ],
  [
   "H8",
   "Leave empty; copper still connects to the other holes listed.",
   "F8, G8, I8, J8"
  ],
  [
   "H9",
   "Leave empty; copper still connects to the other holes listed.",
   "F9, G9, I9, J9"
  ],
  [
   "H10",
   "Leave empty; copper still connects to the other holes listed.",
   "F10, G10, I10, J10"
  ],
  [
   "H11",
   "Leave empty; copper still connects to the other holes listed.",
   "F11, G11, I11, J11"
  ],
  [
   "H12",
   "Leave empty; copper still connects to the other holes listed.",
   "F12, G12, I12, J12"
  ],
  [
   "H13",
   "Leave empty; copper still connects to the other holes listed.",
   "F13, G13, I13, J13"
  ],
  [
   "H14",
   "Leave empty; copper still connects to the other holes listed.",
   "F14, G14, I14, J14"
  ],
  [
   "H15",
   "Leave empty; copper still connects to the other holes listed.",
   "F15, G15, I15, J15"
  ],
  [
   "H16",
   "Leave empty; copper still connects to the other holes listed.",
   "F16, G16, I16, J16"
  ],
  [
   "H17",
   "Leave empty; copper still connects to the other holes listed.",
   "F17, G17, I17, J17"
  ],
  [
   "H18",
   "Leave empty; copper still connects to the other holes listed.",
   "F18, G18, I18, J18"
  ],
  [
   "H19",
   "Leave empty; copper still connects to the other holes listed.",
   "F19, G19, I19, J19"
  ],
  [
   "H20",
   "Leave empty; copper still connects to the other holes listed.",
   "F20, G20, I20, J20"
  ],
  [
   "H21",
   "Leave empty; copper still connects to the other holes listed.",
   "F21, G21, I21, J21"
  ],
  [
   "H22",
   "Leave empty; copper still connects to the other holes listed.",
   "F22, G22, I22, J22"
  ],
  [
   "H23",
   "Leave empty; copper still connects to the other holes listed.",
   "F23, G23, I23, J23"
  ],
  [
   "H24",
   "Female header socket: XIAO D6. USB faces row 30.",
   "F24, G24, I24, J24"
  ],
  [
   "H25",
   "Female header socket: XIAO D5. USB faces row 30.",
   "F25, G25, I25, J25"
  ],
  [
   "H26",
   "Female header socket: XIAO D4. USB faces row 30.",
   "F26, G26, I26, J26"
  ],
  [
   "H27",
   "Female header socket: XIAO D3. USB faces row 30.",
   "F27, G27, I27, J27"
  ],
  [
   "H28",
   "Female header socket: XIAO D2. USB faces row 30.",
   "F28, G28, I28, J28"
  ],
  [
   "H29",
   "Female header socket: XIAO D1. USB faces row 30.",
   "F29, G29, I29, J29"
  ],
  [
   "H30",
   "Female header socket: XIAO D0. USB faces row 30.",
   "F30, G30, I30, J30"
  ],
  [
   "I1",
   "Insulated wire to J30.",
   "F1, G1, H1, J1"
  ],
  [
   "I2",
   "R2: 10k ohm; other lead to 3V3. ",
   "F2, G2, H2, J2"
  ],
  [
   "I3",
   "Insulated wire to GND.",
   "F3, G3, H3, J3"
  ],
  [
   "I4",
   "R5: 10k ohm; other lead to 3V3. ",
   "F4, G4, H4, J4"
  ],
  [
   "I5",
   "Insulated wire to GND.",
   "F5, G5, H5, J5"
  ],
  [
   "I6",
   "R8: 10k ohm; other lead to 3V3. ",
   "F6, G6, H6, J6"
  ],
  [
   "I7",
   "Insulated wire to GND.",
   "F7, G7, H7, J7"
  ],
  [
   "I8",
   "Insulated wire to J29.",
   "F8, G8, H8, J8"
  ],
  [
   "I9",
   "Leave empty; copper still connects to the other holes listed.",
   "F9, G9, H9, J9"
  ],
  [
   "I10",
   "Leave empty; copper still connects to the other holes listed.",
   "F10, G10, H10, J10"
  ],
  [
   "I11",
   "Insulated wire to GND.",
   "F11, G11, H11, J11"
  ],
  [
   "I12",
   "Leave empty; copper still connects to the other holes listed.",
   "F12, G12, H12, J12"
  ],
  [
   "I13",
   "Insulated wire to GND.",
   "F13, G13, H13, J13"
  ],
  [
   "I14",
   "Leave empty; copper still connects to the other holes listed.",
   "F14, G14, H14, J14"
  ],
  [
   "I15",
   "Insulated wire to GND.",
   "F15, G15, H15, J15"
  ],
  [
   "I16",
   "Insulated wire to J28.",
   "F16, G16, H16, J16"
  ],
  [
   "I17",
   "R22: 10k ohm; other lead to 5V. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin.",
   "F17, G17, H17, J17"
  ],
  [
   "I18",
   "Insulated wire to GND.",
   "F18, G18, H18, J18"
  ],
  [
   "I19",
   "R23: 10k ohm; other lead to 5V. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin.",
   "F19, G19, H19, J19"
  ],
  [
   "I20",
   "Insulated wire to GND.",
   "F20, G20, H20, J20"
  ],
  [
   "I21",
   "R24: 10k ohm; other lead to 5V. Relay-input OFF pull-up. Never connect this 5V net directly to an ESP32 pin.",
   "F21, G21, H21, J21"
  ],
  [
   "I22",
   "Insulated wire to GND.",
   "F22, G22, H22, J22"
  ],
  [
   "I23",
   "Leave empty; copper still connects to the other holes listed.",
   "F23, G23, H23, J23"
  ],
  [
   "I24",
   "Leave empty; copper still connects to the other holes listed.",
   "F24, G24, H24, J24"
  ],
  [
   "I25",
   "Leave empty; copper still connects to the other holes listed.",
   "F25, G25, H25, J25"
  ],
  [
   "I26",
   "Leave empty; copper still connects to the other holes listed.",
   "F26, G26, H26, J26"
  ],
  [
   "I27",
   "Leave empty; copper still connects to the other holes listed.",
   "F27, G27, H27, J27"
  ],
  [
   "I28",
   "Leave empty; copper still connects to the other holes listed.",
   "F28, G28, H28, J28"
  ],
  [
   "I29",
   "Leave empty; copper still connects to the other holes listed.",
   "F29, G29, H29, J29"
  ],
  [
   "I30",
   "Leave empty; copper still connects to the other holes listed.",
   "F30, G30, H30, J30"
  ],
  [
   "J1",
   "C1: 100nF ceramic; other lead to GND. Either way round. Sleeve any extended leads.",
   "F1, G1, H1, I1"
  ],
  [
   "J2",
   "Leave empty; copper still connects to the other holes listed.",
   "F2, G2, H2, I2"
  ],
  [
   "J3",
   "Leave empty; copper still connects to the other holes listed.",
   "F3, G3, H3, I3"
  ],
  [
   "J4",
   "Leave empty; copper still connects to the other holes listed.",
   "F4, G4, H4, I4"
  ],
  [
   "J5",
   "Leave empty; copper still connects to the other holes listed.",
   "F5, G5, H5, I5"
  ],
  [
   "J6",
   "Leave empty; copper still connects to the other holes listed.",
   "F6, G6, H6, I6"
  ],
  [
   "J7",
   "Leave empty; copper still connects to the other holes listed.",
   "F7, G7, H7, I7"
  ],
  [
   "J8",
   "C2: 100nF ceramic; other lead to GND. Either way round. Sleeve any extended leads.",
   "F8, G8, H8, I8"
  ],
  [
   "J9",
   "Leave empty; copper still connects to the other holes listed.",
   "F9, G9, H9, I9"
  ],
  [
   "J10",
   "LED NEGATIVE terminal: Power. LED positive goes to 5V, NOT this terminal.",
   "F10, G10, H10, I10"
  ],
  [
   "J11",
   "Leave empty; copper still connects to the other holes listed.",
   "F11, G11, H11, I11"
  ],
  [
   "J12",
   "LED NEGATIVE terminal: Brew. LED positive goes to 5V, NOT this terminal.",
   "F12, G12, H12, I12"
  ],
  [
   "J13",
   "Leave empty; copper still connects to the other holes listed.",
   "F13, G13, H13, I13"
  ],
  [
   "J14",
   "LED NEGATIVE terminal: Steam. LED positive goes to 5V, NOT this terminal.",
   "F14, G14, H14, I14"
  ],
  [
   "J15",
   "Leave empty; copper still connects to the other holes listed.",
   "F15, G15, H15, I15"
  ],
  [
   "J16",
   "C3: 100nF ceramic; other lead to GND. Either way round. Sleeve any extended leads.",
   "F16, G16, H16, I16"
  ],
  [
   "J17",
   "Relay IN terminal: Power. Relay board must be set to LOW trigger.",
   "F17, G17, H17, I17"
  ],
  [
   "J18",
   "Leave empty; copper still connects to the other holes listed.",
   "F18, G18, H18, I18"
  ],
  [
   "J19",
   "Relay IN terminal: Brew. Relay board must be set to LOW trigger.",
   "F19, G19, H19, I19"
  ],
  [
   "J20",
   "Leave empty; copper still connects to the other holes listed.",
   "F20, G20, H20, I20"
  ],
  [
   "J21",
   "Relay IN terminal: Steam. Relay board must be set to LOW trigger.",
   "F21, G21, H21, I21"
  ],
  [
   "J22",
   "Leave empty; copper still connects to the other holes listed.",
   "F22, G22, H22, I22"
  ],
  [
   "J23",
   "Leave empty; copper still connects to the other holes listed.",
   "F23, G23, H23, I23"
  ],
  [
   "J24",
   "Leave empty; copper still connects to the other holes listed.",
   "F24, G24, H24, I24"
  ],
  [
   "J25",
   "R14: 330 ohm; other lead to B14. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "F25, G25, H25, I25"
  ],
  [
   "J26",
   "R12: 330 ohm; other lead to B12. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "F26, G26, H26, I26"
  ],
  [
   "J27",
   "R10: 330 ohm; other lead to B10. Stand upright at B hole; insulated wire from free lead to XIAO pad.",
   "F27, G27, H27, I27"
  ],
  [
   "J28",
   "Insulated wire to I16.",
   "F28, G28, H28, I28"
  ],
  [
   "J29",
   "Insulated wire to I8.",
   "F29, G29, H29, I29"
  ],
  [
   "J30",
   "Insulated wire to I1.",
   "F30, G30, H30, I30"
  ],
  [
   "Left outer rail",
   "5V: external regulated supply positive; A30; C9; R1/R4/R7; all three button LED+ wires; relay-module 5V.",
   "Use separate unused holes along each rail; verify rail continuity before building."
  ],
  [
   "Left inner rail",
   "GND: external supply negative, A29, switch common wires and listed GND ends. Wire this rail to right inner GND.",
   "Use separate unused holes along each rail; verify rail continuity before building."
  ],
  [
   "Right inner rail",
   "GND: join left inner GND. Optocoupler emitters, listed GND ends and relay-module GND. LED negatives do NOT connect here.",
   "Use separate unused holes along each rail; verify rail continuity before building."
  ],
  [
   "Right outer rail",
   "3V3: A28 supplies this rail. C23 and R2/R5/R8 connect here. Never bridge to 5V.",
   "Use separate unused holes along each rail; verify rail continuity before building."
  ]
 ]
}