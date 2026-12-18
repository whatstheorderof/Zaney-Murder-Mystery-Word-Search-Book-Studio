const paths={
 people:"M2 20v-2a6 6 0 0112 0v2M8 4a3 3 0 100 6 3 3 0 000-6M16 5a3 3 0 010 6m1 2a6 6 0 015 6v1",
 landscape:"M3 4h18v16H3zM3 17l6-7 5 6 3-3 4 4M16 7a1.5 1.5 0 1 0 .01 3 1.5 1.5 0 0 0-.01-3",
 books:"M3 4v16M7 4v16M11 5v15M15 5l5 14M3 8h4M3 16h4",save:"M4 3h12l5 5v13H3V3zM7 3v6h9V3M7 21v-8h10v8",
 download:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",down:"m6 9 6 6 6-6",right:"m9 6 6 6-6 6",left:"m15 6-6 6 6 6",
 sliders:"M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 4h4v4h-4zM15 10h4v4h-4zM6 16h4v4H6z",
 list:"M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",file:"M5 2h10l4 4v16H5zM14 2v5h5",open:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",
 minus:"M5 12h14",plus:"M5 12h14M12 5v14",crop:"M8 4H4v4M16 4h4v4M4 16v4h4m8 0h4v-4M8 8h8v8H8z",
 pencil:"m4 16 12-12q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4M4 16l4 4",
 check:"m5 12 4 4L19 6",folder:"M3 19V5h7l2 3h9v11z",key:"M14 10a5 5 0 1 1 0 .1L4 20H2v-4l8-8",x:"m6 6 12 12M6 18 18 6",
 grid:"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18m6-18v18",print:"M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z",upload:"M12 16V3M7 8l5-5 5 5M4 16v5h16v-5",
 package:"m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M8 4l9 5",
 copy:"M8 8h12v13H8zM4 16V3h12",type:"M4 7V4h16v3m-8-3v16m-4 0h8",trash:"M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
 seal:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 12l3 3 7-7"
};
export const icon=k=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
