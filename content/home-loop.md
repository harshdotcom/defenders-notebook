```sketch w=560 h=330 alt="A loop of five steps: see it, guess, type it, break your own copy, explain it, and back to the start."
const b=[['See what\ngoes wrong',205,8,'soft'],['Guess what\nhappens',390,90,'ref'],['Type it\nyourself',330,238,'own'],['Break your\nown copy',80,238,'mut'],['Fix it and\nsay why',20,90,'ok']].map(([l,x,y,c])=>box(x,y,150,74,l,{c,fill:c,tc:'ink'}));
arrow([357,45],[455,86],{bend:-.2}); arrow([470,168],[425,234],{bend:-.1}); arrow([326,278],[236,278]); arrow([140,234],[100,170],{bend:-.1}); arrow([100,86],[202,45],{bend:-.2})
```
