finit
mov dword [result],0x40800000 ;IEEE754 hex of 4
fld dword [result]
fld dword [a]
fmulp
fld dword [c]
fmulp
fld dword [b]
fld dword [b]
fmulp
fxch ;https://board.flatassembler.net/topic.php?p=202563#202563
fsubp
fsqrt
mov dword [result],0x0 ;IEEE754 hex of 0
fld dword [result]
fld dword [b]
fsubp
fxch ;https://board.flatassembler.net/topic.php?p=202563#202563
faddp
mov dword [result],0x40000000 ;IEEE754 hex of 2
fld dword [result]
fld dword [a]
fmulp
fdivp
fstp dword [result]
