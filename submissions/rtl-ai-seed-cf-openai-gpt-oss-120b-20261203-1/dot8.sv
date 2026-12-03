module dot8 (
    input wire [63:0] a,
    input wire [63:0] b,
    output wire signed [31:0] result
);
    wire signed [15:0] prod0 = $signed(a[7:0]) * $signed(b[7:0]);
    wire signed [15:0] prod1 = $signed(a[15:8]) * $signed(b[15:8]);
    wire signed [15:0] prod2 = $signed(a[23:16]) * $signed(b[23:16]);
    wire signed [15:0] prod3 = $signed(a[31:24]) * $signed(b[31:24]);
    wire signed [15:0] prod4 = $signed(a[39:32]) * $signed(b[39:32]);
    wire signed [15:0] prod5 = $signed(a[47:40]) * $signed(b[47:40]);
    wire signed [15:0] prod6 = $signed(a[55:48]) * $signed(b[55:48]);
    wire signed [15:0] prod7 = $signed(a[63:56]) * $signed(b[63:56]);

    wire signed [31:0] se0 = {{16{prod0[15]}}, prod0};
    wire signed [31:0] se1 = {{16{prod1[15]}}, prod1};
    wire signed [31:0] se2 = {{16{prod2[15]}}, prod2};
    wire signed [31:0] se3 = {{16{prod3[15]}}, prod3};
    wire signed [31:0] se4 = {{16{prod4[15]}}, prod4};
    wire signed [31:0] se5 = {{16{prod5[15]}}, prod5};
    wire signed [31:0] se6 = {{16{prod6[15]}}, prod6};
    wire signed [31:0] se7 = {{16{prod7[15]}}, prod7};

    wire signed [31:0] sum01 = se0 + se1;
    wire signed [31:0] sum23 = se2 + se3;
    wire signed [31:0] sum45 = se4 + se5;
    wire signed [31:0] sum67 = se6 + se7;

    wire signed [31:0] sum0123 = sum01 + sum23;
    wire signed [31:0] sum4567 = sum45 + sum67;

    assign result = sum0123 + sum4567;
endmodule
