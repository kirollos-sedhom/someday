// Things to understand: id | field | picture | question | what makes it interesting
const FIELDS = { machine: 'Machines', body: 'The body', chem: 'Chemistry', space: 'Space and physics', nature: 'Nature', digital: 'Digital' };
const KNOW = `ac|machine|q_ac|How does an air conditioner make cold air?|It doesn't make cold at all. It picks up the heat in your room and carries it outside.
rocket|machine|rocket|How does a rocket fly with nothing to push against?|There's no air in space, so it can't push on that. It throws its own exhaust backwards, and that turns out to be enough.
fridge|machine|q_gears|Why is the back of a fridge warm?|The heat it takes out of your food has to go somewhere.
jet|machine|q_gears|Why doesn't a jet engine melt?|The gas inside can be hotter than the melting point of the blades it spins.
wing|machine|q_bird|How does a wing hold up a plane?|The explanation many of us heard at school, about air racing to meet at the back of the wing, is wrong.
microwave|machine|q_gears|How does a microwave heat the soup but barely the bowl?|Soup is full of water, and water molecules can't ignore what's going on in there.
lift|machine|q_gears|What stops a lift from falling if a cable snaps?|There's more than one cable, and there's a brake that doesn't need electricity.
battery|machine|q_chip|What happens inside a battery when you charge it?|Nothing gets poured in. Lithium ions move from one side to the other and wait there.
headphones|machine|q_gears|How do headphones cancel noise?|They don't block it. They play you a second sound that's its exact opposite.
touch|machine|q_chip|How does a screen feel your finger?|On most phones it isn't pressure. Your finger disturbs a tiny electric field.
memory|body|q_brain|How does your brain keep a memory?|A memory isn't stored in one single place, and recalling it can change it slightly.
stomach|body|q_stomach|Why doesn't your stomach digest itself?|Its acid can dissolve some metals. The cells lining it live for only a few days.
sleep|body|q_brain|Why do you have to sleep?|Nobody has the whole answer yet, but your brain is far from switched off.
immune|body|q_germs|How does your body remember an illness?|Some of your cells can recognise an old enemy decades later.
diabetes|body|q_stomach|What goes wrong in diabetes?|The blood is full of sugar, yet the cells that need it can't get enough of it in.
heart|body|q_heart|What tells your heart to beat?|Not your brain. The heart makes its own electrical signal.
fever|body|q_germs|Why do you get a fever?|The germ isn't heating you. Your own brain turned the thermostat up.
allergy|body|q_germs|Why does harmless pollen make people ill?|The pollen does very little. The trouble comes from the defence.
cancer|body|q_germs|How does a healthy cell become cancer?|It usually takes more than one mistake, and your body catches most of them.
hearing|body|q_brain|How does your ear turn air into music?|Deep inside, microscopic hairs in liquid turn movement into electricity.
painkiller|body|q_flask|How does a painkiller know where it hurts?|It doesn't. It goes everywhere your blood goes.
pressure|body|q_heart|What does high blood pressure do while you feel nothing?|It can be there for years without a single symptom.
soap|chem|q_flask|How does soap remove grease that water can't?|One end of each soap molecule loves water. The other end loves fat.
flame|chem|q_flame|What is a flame made of?|In a candle it isn't really the wick that burns, or even the solid wax.
rust|chem|q_flask|Why does iron rust when gold doesn't?|Rust takes up more room than the iron it came from, enough to crack concrete.
dough|chem|bread|What makes bread rise?|Millions of living cells eat sugar and breathe out gas. Then you bake them.
glue|chem|q_flask|Why doesn't glue stick to the inside of its bottle?|It's waiting for something the bottle keeps away from it.
ice|chem|q_flask|How does salt melt ice without heating it?|The mixture actually gets colder.
onion|chem|q_flask|Why do onions make you cry?|The onion only makes its weapon at the moment you cut it.
plastic|chem|q_flask|How does oil become a plastic bottle?|Small molecules hold hands until there are thousands in a row.
elements|chem|q_flask|Why does the periodic table have that odd shape?|Its inventor left gaps for elements nobody had found, and some of his predictions came true.
blackhole|space|q_hole|What would happen if you fell into a black hole?|Someone watching from far away would never quite see you arrive.
sky|space|q_planet|Why is the sky blue but the sunset red?|It's the same light and the same air. Only the distance changes.
tides|space|q_planet|How does the Moon move the sea?|There are two bulges of water, and one is on the side facing away from the Moon.
magnet|space|q_gears|What makes a magnet magnetic?|Countless tiny magnets inside it agree on a direction.
time|space|q_planet|Does time really slow down when you move fast?|Yes. Clocks flown around the world on planes have measured it.
sun|space|q_planet|How does the Sun burn without oxygen?|It isn't burning. It presses atoms together until they join.
orbit|space|q_planet|Why doesn't the space station fall down?|It does, all the time. It just keeps missing the Earth.
trees|nature|q_tree|How does a tall tree lift water with no pump?|The water is pulled from the top, not pushed from the bottom.
birds|nature|q_bird|How do birds find their way across a continent?|They use the Sun, the stars, and very likely the Earth's magnetic field.
octopus|nature|q_cable|How does an octopus think with its arms?|Most of its nerve cells aren't in its head.
bees|nature|q_tree|How do bees agree on a new home?|Scouts dance for the place they like, and the dancing settles it.
quakes|nature|q_tree|Why can't anyone predict the day of an earthquake?|We know quite well where they'll happen. When is another matter.
lightning|nature|eclipse|How does a cloud make lightning?|It seems to start with bits of ice bumping into each other, and scientists still argue about the spark.
eye|nature|q_brain|How could something as complex as an eye evolve?|Even a patch that only tells light from dark is already useful.
ai|digital|q_chip|How does an AI write a sentence?|It builds it one small piece at a time. The strange part is how much it had to learn to do that.
secret|digital|q_chip|How can two strangers share a secret in public?|Your browser does it every time you open a secure page.
cable|digital|q_cable|How does a message cross an ocean?|Mostly not by satellite. It runs along the sea floor, in a cable about as thick as a garden hose.
qr|digital|q_chip|How can a damaged QR code still work?|Depending on how it was made, nearly a third of it can be missing.
gps|digital|q_planet|How does your phone know where it is?|It listens to clocks in space. Ignore Einstein and the position would drift by kilometres a day.
camera|digital|q_chip|How does a camera turn light into a picture?|In most cameras each pixel sees only one colour. The rest is worked out.
mp3|digital|q_chip|Where does the rest of the song go in an MP3?|It throws away the parts your ears were unlikely to notice.
chip|digital|q_chip|How can a pile of switches do maths?|There are billions of them, and each one can only be on or off.
search|digital|q_cable|How can Google search the whole web in under a second?|It doesn't. It looks in an index that it made earlier.
quantum|digital|q_chip|What would a quantum computer be good at?|Not everything. For most jobs, your laptop would do better.`.split('\n').map(l => { const [id, field, art, title, blurb] = l.split('|'); return { id: 'k-' + id, room: 'know', field, art, title, blurb, price: '', f: [] }; });
