// Santa drawn with gradients and soft shadows so he reads as a rounded 3D character.
// Light comes from the top left.

const shade = (id, stops, props = { cx: "0.35", cy: "0.3", r: "0.8" }) => (
  <radialGradient id={id} {...props}>
    {stops.map(([offset, color]) => (
      <stop key={offset} offset={offset} stopColor={color} />
    ))}
  </radialGradient>
);

export default function SantaFigure() {
  return (
    <svg className="santa-call__figure" viewBox="0 0 160 180" aria-hidden="true">
      <defs>
        {shade("sc-red", [[0, "#ff7a6b"], [0.45, "#e3212b"], [1, "#8c0716"]])}
        {shade("sc-fur", [[0, "#ffffff"], [0.6, "#f1f5fb"], [1, "#b7c4da"]])}
        {shade("sc-skin", [[0, "#ffe7d2"], [0.6, "#f9bf97"], [1, "#d98a68"]])}
        {shade("sc-nose", [[0, "#ffc2b0"], [0.55, "#f4735f"], [1, "#bd3f35"]])}
        {shade("sc-green", [[0, "#5fd08a"], [0.55, "#178a47"], [1, "#07502a"]])}
        {shade("sc-black", [[0, "#6b7486"], [0.45, "#272d3a"], [1, "#07090f"]])}
        {shade("sc-gold", [[0, "#fff6bf"], [0.5, "#f7c52b"], [1, "#a96d06"]])}
        {shade("sc-blush", [[0, "rgba(244,82,90,0.65)"], [1, "rgba(244,82,90,0)"]], { cx: "0.5", cy: "0.5", r: "0.5" })}
        {shade("sc-ground", [[0, "rgba(0,0,0,0.4)"], [1, "rgba(0,0,0,0)"]], { cx: "0.5", cy: "0.5", r: "0.5" })}
      </defs>

      {/* shadow on the floor */}
      <ellipse cx="78" cy="171" rx="52" ry="8" fill="url(#sc-ground)" />

      {/* boots */}
      <ellipse cx="58" cy="162" rx="19" ry="11" fill="url(#sc-black)" />
      <ellipse cx="99" cy="162" rx="19" ry="11" fill="url(#sc-black)" />
      <ellipse cx="51" cy="157" rx="7" ry="3" fill="#fff" opacity="0.35" />
      <ellipse cx="92" cy="157" rx="7" ry="3" fill="#fff" opacity="0.35" />

      {/* resting arm and mitten */}
      <path d="M50 104Q27 111 29 133" stroke="#a80d1c" strokeWidth="21" strokeLinecap="round" fill="none" />
      <path d="M47 102Q28 109 27 128" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="29" cy="139" r="11" fill="url(#sc-green)" />
      <ellipse cx="29" cy="131" rx="12" ry="6" fill="url(#sc-fur)" />

      {/* belly */}
      <path d="M78 88C106 88 121 118 119 142Q117 160 78 160T37 142C35 118 50 88 78 88Z" fill="url(#sc-red)" />
      <rect x="71" y="96" width="14" height="60" rx="7" fill="url(#sc-fur)" />

      {/* belt and buckle */}
      <path d="M38 130Q78 142 118 130L119 142Q78 155 37 142Z" fill="url(#sc-black)" />
      <rect x="66" y="132" width="24" height="18" rx="5" fill="url(#sc-gold)" />
      <rect x="72" y="137" width="12" height="8" rx="2" fill="#272d3a" />

      {/* hem */}
      <path d="M39 151Q78 167 117 151Q123 161 112 164Q78 176 44 164Q33 161 39 151Z" fill="url(#sc-fur)" />

      {/* waving arm */}
      <g className="santa-call__arm">
        <path d="M105 104Q132 101 134 72" stroke="#b80f1f" strokeWidth="21" strokeLinecap="round" fill="none" />
        <path d="M105 99Q126 96 129 75" stroke="#f4535c" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
        <ellipse cx="122" cy="55" rx="6" ry="9" transform="rotate(-35 122 55)" fill="url(#sc-green)" />
        <ellipse cx="135" cy="52" rx="12" ry="15" fill="url(#sc-green)" />
        <ellipse cx="134" cy="70" rx="14" ry="8" fill="url(#sc-fur)" />
      </g>

      {/* head */}
      <circle cx="51" cy="68" r="7" fill="url(#sc-skin)" />
      <circle cx="105" cy="68" r="7" fill="url(#sc-skin)" />
      <circle cx="78" cy="66" r="30" fill="url(#sc-skin)" />

      {/* beard: shadow first, then the puffs */}
      <path d="M48 70C39 96 56 123 78 124C100 123 117 96 108 70Q94 90 78 84Q62 90 48 70Z" fill="#000" opacity="0.18" transform="translate(0 4)" />
      <path d="M48 70C38 82 42 98 52 101C53 114 66 123 78 120C90 123 103 114 104 101C114 98 118 82 108 70Q94 90 78 84Q62 90 48 70Z" fill="url(#sc-fur)" />

      {/* mouth, moustache, nose */}
      <path d="M68 87Q78 101 88 87Z" fill="#8c1c24" />
      <path d="M78 82C70 75 56 79 56 91C63 95 74 94 78 87C82 94 93 95 100 91C100 79 86 75 78 82Z" fill="url(#sc-fur)" />
      <circle cx="78" cy="77" r="8.5" fill="url(#sc-nose)" />

      {/* cheeks, eyes, brows */}
      <circle cx="59" cy="74" r="9" fill="url(#sc-blush)" />
      <circle cx="97" cy="74" r="9" fill="url(#sc-blush)" />
      <g className="santa-call__eyes">
        <ellipse cx="66" cy="65" rx="5" ry="6.5" fill="url(#sc-black)" />
        <ellipse cx="90" cy="65" rx="5" ry="6.5" fill="url(#sc-black)" />
        <circle cx="64.5" cy="62.5" r="2" fill="#fff" />
        <circle cx="88.5" cy="62.5" r="2" fill="#fff" />
      </g>
      <path d="M59 56q7-6 14-1M83 55q7-5 14 1" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* hat */}
      <path d="M106 49C102 18 77 6 54 13C32 20 22 39 25 58Q35 40 51 37L50 49Z" fill="url(#sc-red)" />
      <path d="M46 54Q78 34 110 54" stroke="#000" strokeOpacity="0.18" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M46 50Q78 30 110 50" stroke="#f4f7fc" strokeWidth="15" strokeLinecap="round" fill="none" />
      <circle cx="24" cy="61" r="11" fill="url(#sc-fur)" />
    </svg>
  );
}
