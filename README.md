# s2e-new

Hosted files for the Sun 2 Energy "Build your system" page (Webflow staging build).

- `builder/viewer.html` – 3D house model (three.js), driven by `postMessage` `{type:'s2e-config', config:{panels,batteries,offgrid,mode}}`
- `builder/three-d-stage.js` – 3D stage component used by the viewer
- `builder/calc.js` – calculation core (no DOM), ported from the design canvas; verified against the Webflow default figures
- `builder/builder.js` – page hook-up (next)

Not connected to the live sun2energy.co.uk site.
