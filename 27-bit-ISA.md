---
layout: post
author: Hemachander Rubeshkumar
tags: [portfolio, in-progress, embedded systems, computer architecture, verilog, fpga, rtl]
permalink: /27-bit-arch/
title: 27-bit Computer Architecture
---
## Project Background
Developed as part of **EE 4304 (Computer Architecture)** at the University of Texas at Dallas (August 2023 – December 2024), this project involved designing, specifying, and verifying a complete **27-bit processor architecture** from the ground up in Verilog.

## Why 27-bits?
This was part of the final exam for my Computer Architecture class, and the brilliant Professor Swartz had setup a script to randomize certain variables for all of us to make sure we all did our independent designs. And that system had delivered me, a 27-bit processor. The numbers were intentionally chosen to be odd to throw off any AI assistance as at the time, they were not sufficiently equipped to handle such an odd design decision. 

## Design Requirements
We were to write and simulate, the memory controller, registers, ALU, and the full processor that combines these components. We were to record the test case instructions into the registers before runtime. Of course, the testbench was also to be written in Verilog. To run this, we used EDA Playground, an online verilog simulator. (It has other capabilities as well, but that was its use here).

### The test programs:

* **Program A (90% of grade):**

```text
A + B = C; 
C + A = C; 
```

* **Program B (Final 10% of grade):**

```text
for (int i = 0; i < 10; i++) {
    B += A;
}
A = B; 
```

*(Note: These are representative test cases rather than the exact exam code.)*

## Instruction Set Architecture
To begin, I decided to start by going through our test conditions, and start with the ALU. I started my design based off the MIPS architecture, and split all potential instructions into R, I, and J-type instructions. R-type were Arithmetic instructions, simple additions, subtractions, etc. I-type instuctions involved memory management, such as read or write instructions. J-type instuctions were reserved for branching. Given the test cases, I could have just chosen a few instructions, but given I did have 27-bits to work with, I decided to make use of them and build out the ISA.

* **Register File:**
  
     * Address Bus: 12 bits ($2^{12}$ possible registers)
     * Program Counter (PC): Increments by 12 per instruction
     * Data Width: 24 bits per register (3 bytes)
     * Size: 4 registers addressed by 2 bits ($4 \times 24$-bit layout)

* **ALU & Memory Layout:**
  
     * Instruction Entry Point: `0x800` ($16^2 \times 8 = 2048$), with all programs loaded relative to this address
     * Program Counter start: `0x800`

### Instruction Formats

* **ISA Overview:** 27-bit total instruction width, 16-bit immediate field, and a 5-bit opcode field supporting up to 32 base instructions ($2^5$).

* **I-Type Format:**

```text
[op_code (5 bits)][Address A (2 bits)][Address B (2 bits)][Immediate (16 bits)][2 spare bits]
```

* **R-Type Format:**

```text
[op_code (5 bits)][Address A (2 bits)][Address B (2 bits)][Result Address (2 bits)][Function (5 bits)][11 spare bits]
```

* **J-Type Format:**

```text
[op_code (5 bits)][Immediate (12 bits)][10 spare bits]
```

*(Allows jumping to any absolute 12-bit address when the immediate is sign-extended).*

### Opcode & Instruction Mapping

* **Opcode 00000 (R-Type):** ALU controlled by function bits (supports up to 32 arithmetic operations).
* **Opcode 1XXXX (J-Type):** Jump operations (supports 16 operations).
* **Opcode 0XXXX, excluding 00000 (I-Type):** Immediate arithmetic and memory management (supports 15 operations).

#### Key Instructions

* **R-type (Opcode + Function):** `00000-00000` (Add), `00000-00001` (Subtract)
* **I-type (Opcode):** `01000` (Load Word), `01100` (Store Word)
* **J-type (Opcode):** `10000` (Jump), `10010` (BEQ - Branch if Equal), `10001` (BNE - Branch not Equal)

Now, for the sake of simplicity, I avoided using a Decode, as I could afford to lose some efficiency on this front. This meant I could use certain bits directly as control wires. Bits were reserved for the addresses of the inputs A and B, as well as the output C, leaving the rest for the ISA and control. Before I could fully get to deciding the amount of bits to leave to the ALU instruction, I had to determine the actual processor's architecture.

![Info.json](/images/27Arch.png)
<div style="text-align: center;">
    Rough MSPaint Sketch of the Processor Architecture
</div>

With the control wires layed out, it was easy to work out what wires were needed, and hard-code them to a certain index of the instruction. I re-arranged to condense multiple functions to the same bit, which i used to represent if the instruction was R, I, or J type earlier, minimizing the number of wires needed. Then, with the use of a few logic gates to further condense, I now knew how many extra bits I had to work with for the ALU instructions.

![Info.json](/images/27ISA.png)
<div style="text-align: center;">
    ISA Instruction Set Laid out in text
</div>

To be honest, I needed the "7 important instructions," but I wanted to fully flesh out what a 27-bit architecture could look like, and wrote as many as I could think of.

![Info.json](/images/27ALUverilog.png)
<div style="text-align: center;">
    All the ALU operations that were listed above, in Verilog
</div>

## 27-bit Memory Management
27-bits is an odd number, and very incompatible with the convention of Bytes and Nybbles. This makes memory management incredibly inefficient. Powers of 2, in binary, allow for many optimizations on this front. My approach was to simply use buffer bits, but this does mean you waste a lot of potential memory. An additional design constraint was to use Harvard Architecture, meaning having one memory registers for instructions and data, which I simplified by virtually partitioning the storage into 2 halves. This is what the 0x800 and \<0x800 represent in the MSPaint Sketch. 

## RTL Verification
To verify the architecture, the register, memory, and alu were all modelled as separate .v files, which were connected together into a processor.v file. This was verified in a separate testbench .tb file. Program instructions were tested by hardcoding the program into the registers using the designed ISA. This avoided the need to write a custom compiler, and given the scale of the test programs, was more efficient

## Further considerations
This is a very basic architecture, incredibly primative, and nothing compared to those developed by decades of innovation at Intel and AMD. Decodes, multi-layer processors, pipeline architecture, threading, multi-threading, maintaining backwards compatibility with newer ISAs, etc. are all considerations that were beyond the scope of this particular project, though I would love to tackle them in a future project. Maybe a custom compiler would be worth looking into as well, to easily test and push the limits of the architecture.
