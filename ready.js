setCps(145/60/4)

// KICK
  
$: s("sbd!4")._scope()
  
$: s("sbd!4").distort("3:.4").gain(0.5)._scope()

.duck("2:3:4").duckattack(.2).duckdepth(.8)

// DRUMS

// $: s("sd*16").gain(0.08)

$: sound("bd hh sd oh bd hh sd oh").bank("RolandTR808").gain(0.2)

// BASS

$bass: n(irand(4).sub(7).seg(8)).scale("c:minor").rib(10,1)
  
.distort("2.2:.3")
  
.s("sawtooth").lpf(175).lpenv(slider(10,0,10)).lpq(10).orbit(2)

// FOGHORN

$: s("supersaw").rel(5).beat(2,32).slow(2).orbit(2).detune(1)
.fm("2")

.fmh(2.04)

.room(1)
.roomsize(6)

$: s("pulse").orbit(4).seg(8).dec(.1).gain(0.5)