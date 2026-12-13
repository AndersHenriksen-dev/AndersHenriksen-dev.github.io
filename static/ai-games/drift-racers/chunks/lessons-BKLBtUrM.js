// src/drift/schools/lessons.ts
var e = {
	"Glide School": "Get up to speed, start the swing about 15 m before the bend and hold the countersteer with the gas on all the way round to the finish line.",
	"Hairpin School": "The first bend turns all the way back on itself and the second goes the other way, so you catch one slide and swing straight into the next.",
	"Switchback School": "Three quarter turns that switch side each time, so swing once for each bend and hold it rather than flicking.",
	"Chicane School": "The road is narrower and the bends come close together, so start each swing a little earlier than feels right.",
	"Corkscrew School": "Two full turns back on themselves in opposite directions, so tap the brake mid-slide if the line runs wide.",
	"Final Exam": "Five bends nearly as tight as the full ice tracks, so put together everything the other ice schools taught.",
	"Handbrake School": "Pull the handbrake as you turn in so the back steps out, then let it go and keep the gas held to carry the slide round the bend.",
	"Lift-off School": "Leave the handbrake alone here and lift off the gas as you turn in so the back steps out, then press it again to hold the drift.",
	"Linking School": "Three bends that switch side, so keep the gas on as one drift ends and steer the other way to swing straight into the next.",
	"Drizzle School": "The rain takes away about a third of the grip, so brake a little earlier and steer a little less, and the back still steps out on its own.",
	"Downpour School": "Two bends that switch side in the rain, so keep your steering small and your slides short, since a big slide on a wet road takes longer to catch.",
	"Gravel School": "Dirt holds less than asphalt, so the slide starts on its own if you turn in with the gas held and lasts as long as you keep it held.",
	"Pendulum School": "Dirt drags at the car, so lifting off mid-slide costs speed fast, and the fast way is to stay on the gas and steer to open or tighten the drift.",
	"Forest School": "Three bends on a narrower road, so start each drift early and let it carry you across to the right side for the next bend.",
	"Cone School": "Drift round the bend as close to the inside cones as you dare, since every cone you knock over adds time to your result.",
	"Apron School": "You can run a few metres wide past the cones without going out, so a wide drift that clips nothing can be quicker than a tight one that does.",
	"Gate School": "Three bends between close lines of cones, so steer small and keep the drift going all the way through.",
	"Dune School": "Sand drags at the car all the time, so keep the gas held round this wide bend and take a big, round line with only a small slide.",
	"Drag School": "A big slide digs the tyres into the sand and costs speed, so turn in early and keep the car almost straight with the gas on.",
	"Soft Edge School": "The soft sand past the edge is far heavier than the track, so stay on the packed sand through all three bends even if it means a slower line.",
	"Polish School": "The polished floor holds about half what asphalt does, so a full-gas start spins the wheels and the back steps out at a lower speed than on a road.",
	"Long Slide School": "Slides on concrete go on for longer, so start the turn early and use small corrections to keep the car off the outside cones.",
	"Ramp School": "Three tight bends, the last two the same way, so hold one long slide through them instead of straightening up in between."
};
function t(t) {
	return e[t] ?? "";
}
export { t as lessonFor };
