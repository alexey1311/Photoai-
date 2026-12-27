/* Что на фото? — распознавание объектов на изображениях через MobileNet */
'use strict';

const $ = (id) => document.getElementById(id);
const el = {
  status: $('status'),
  fileInput: $('file-input'),
  btnCamera: $('btn-camera'),
  btnGallery: $('btn-gallery'),
  resultCard: $('result-card'),
  preview: $('preview'),
  loader: $('loader'),
  results: $('results'),
  btnRetry: $('btn-retry'),
  historyCard: $('history-card'),
  history: $('history'),
  btnClear: $('btn-clear'),
  canvas: $('work-canvas'),
};

/* Перевод популярных классов MobileNet на русский */
const RU = {
  'goldfish, Carassius auratus': 'золотая рыбка', 'labrador retriever': 'лабрадор',
  'golden retriever': 'голден-ретривер', 'German shepherd, German shepherd dog': 'немецкая овчарка',
  'tabby, tabby cat': 'полосатый кот', 'Egyptian cat': 'египетский кот', 'Persian cat': 'персидский кот',
  'tiger cat': 'кот-тигр', 'pug, pug-dog': 'мопс', 'Chihuahua': 'чихуахуа', 'poodle': 'пудель',
  ' Siberian husky': 'хаски', 'siberian husky': 'хаски', 'British shorthair': 'британский кот',
  'candle': 'свеча', 'espresso': 'эспрессо', 'cup': 'чашка', 'coffee mug': 'кружка',
  'coffee maker': 'кофеварка', 'pizza, pizza pie': 'пицца', 'cheeseburger': 'чизбургер',
  'French loaf': 'багет', 'bagel, beigel': 'бейгл', 'pretzel': 'крендель', 'banana': 'банан',
  'Granny Smith': 'яблоко (грэнни-смит)', 'orange': 'апельсин', 'strawberry': 'клубника',
  'lemon': 'лимон', 'pineapple': 'ананас', 'watermelon': 'арбуз', 'grape': 'виноград',
  'sandal': 'сандалия', 'running shoe': 'кроссовки', 'sneaker': 'кроссовки',
  'fountain': 'фонтан', 'lakeside, lakeshore': 'берег озера', 'seashore, coast': 'морской берег',
  'volcano': 'вулкан', 'mountain': 'гора', 'cliff, drop': 'утёс', 'sandbar, sand bar': 'отмель',
  'barn': 'амбар', 'church, church building': 'церковь', 'castle': 'замок', 'palace': 'дворец',
  'monastery': 'монастырь', 'viaduct': 'виадук', 'bridge': 'мост', 'beach wagon, station wagon': 'универсал (авто)',
  'sports car, sport car': 'спорткар', 'convertible': 'кабриолет', 'minivan': 'минивэн',
  'jeep, landrover': 'джип', 'fire engine, fire truck': 'пожарная машина', 'ambulance': 'скорая помощь',
  'police van': 'полицейский фургон', 'taxi, cab': 'такси', 'school bus': 'школьный автобус',
  'airliner': 'авиалайнер', 'warplane, military plane': 'военный самолёт', 'bicycle': 'велосипед',
  'mountain bike, all-terrain bike': 'горный велосипед', 'tricycle, trike': 'трёхколёсный велосипед',
  'electric locomotive': 'электровоз', 'passenger car, coach': 'вагон', 'traffic light, traffic signal': 'светофор',
  'street sign': 'дорожный знак', 'stoplight, traffic light': 'светофор', 'parking meter': 'парковочный автомат',
  'pay-phone': 'телефон-автомат', 'cellular telephone, cellular phone, cellphone': 'мобильный телефон',
  'laptop, laptop computer': 'ноутбук', 'desktop computer': 'настольный компьютер',
  'monitor': 'монитор', 'keyboard': 'клавиатура', 'computer keyboard': 'клавиатура', 'mouse': 'мышь',
  'iPod': 'айпод', 'television, TV': 'телевизор', 'router': 'роутер', 'remote control, remote': 'пульт',
  'smartphone': 'смартфон', 'digital watch': 'электронные часы', 'analog clock': 'часы со стрелками',
  'wall clock': 'настенные часы', 'watch': 'наручные часы', 'backpack': 'рюкзак',
  'sunglasses, dark glasses': 'солнечные очки', 'wallet': 'кошелёк', 'purse': 'сумочка',
  'bikini': 'бикини', 'cardigan': 'кардиган', 'jersey': 'джерси', 'T-shirt, tee shirt': 'футболка',
  'jean': 'джинсы', 'sock': 'носок', 'running shoe': 'кроссовок', 'highheel': 'туфли на каблуке',
  'vase': 'ваза', 'wall socket': 'розетка', 'lampshade': 'абажур', 'table lamp': 'настольная лампа',
  'sofa': 'диван', 'studio couch': 'кушетка', 'wardrobe': 'шкаф', 'chest': 'сундук',
  'bookcase': 'книжный шкаф', 'bookshop': 'книжный магазин', 'library': 'библиотека',
  'restaurant, eating house': 'ресторан', 'dining table': 'обеденный стол', 'cinema, movie theater': 'кинотеатр',
  'teddy, teddy bear': 'мишка', 'toyshop': 'магазин игрушек', 'ballpoint, ballpoint pen': 'ручка',
  'pencil': 'карандаш', 'notebook': 'тетрадь', 'book jacket, dust cover': 'книга', 'comic book': 'комикс',
  'crossword puzzle': 'кроссворд', 'piano': 'рояль', 'accordion': 'аккордеон', 'guitar': 'гитара',
  'electric guitar': 'электрогитара', 'violin': 'скрипка', 'drum': 'барабан', 'maraca': 'марака',
  'broom': 'метла', 'hammer': 'молоток', 'screwdriver': 'отвёртка', 'wrench': 'гаечный ключ',
  'chain saw, chainsaw': 'цепная пила', 'drill': 'дрель', 'shovel': 'лопата', 'plunger': 'вантуз',
  'toilet seat': 'сиденье унитаза', 'sink': 'раковина', 'bathtub': 'ванна', 'soap dispenser': 'дозатор мыла',
  'vacuum, vacuum cleaner': 'пылесос', 'washer, washing machine': 'стиральная машина',
  'refrigerator, fridge': 'холодильник', 'microwave': 'микроволновка', 'toaster': 'тостер',
  'frying pan': 'сковорода', 'wok': 'вок', 'plate': 'тарелка', 'soup bowl': 'супница',
  'wine bottle': 'бутылка вина', 'beer glass': 'стакан пива', 'beer bottle': 'бутылка пива',
  'water bottle': 'бутылка воды', 'red wine': 'красное вино', 'martini': 'мартини',
  'vodka': 'водка', 'gin': 'джин', 'corkscrew': 'штопор', 'bottlecap': 'крышка бутылки',
  'sunglasses': 'солнечные очки', 'umbrella': 'зонт', 'walking stick': 'трость',
  'mask': 'маска', 'swimming cap': 'плавательная шапочка', 'ski': 'лыжи', 'snowplow': 'снегоуборщик',
  'solar dish': 'солнечная батарея', 'solar panel': 'солнечная панель', 'space shuttle': 'шаттл',
  'projectile, missile': 'ракета', 'tank, army tank': 'танк', 'submarine': 'подводная лодка',
  'sailboat': 'парусник', 'canoe': 'каноэ', 'catamaran': 'катамаран', 'lifeboat': 'спасательная шлюпка',
  'gondola': 'гондола', 'aircraft carrier': 'авианосец', 'paddlewheel': 'колесо парохода',
  'trimaran': 'тримаран', 'fireboat': 'пожарный катер', 'airship, dirigible': 'дирижабль',
  'balloon': 'воздушный шар', 'parachute': 'парашют', 'scuba': 'акваланг', 'snorkel': 'трубка для плавания',
  'oxygen mask': 'кислородная маска', 'compass': 'компас', 'sewing machine': 'швейная машинка',
  'typewriter keyboard': 'клавиатура печатной машинки', 'cash machine': 'банкомат',
  'combination lock': 'замок с кодом', 'padlock': 'навесной замок', 'safe': 'сейф', 'vault': 'хранилище',
  'piggy bank': 'копилка', 'vending machine': 'торговый автомат', 'gas pump': 'бензоколонка',
  'gasoline pump': 'бензоколонка', 'trolleybus': 'троллейбус', 'streetcar': 'трамвай',
  'train': 'поезд', 'bullet train, bullet': 'скоростной поезд', 'cab, hack': 'такси',
  'tractor': 'трактор', 'forklift': 'погрузчик', 'crane': 'кран', 'bulldozer': 'бульдозер',
  'excavator': 'экскаватор', 'snowmobile': 'снегоход', 'go-kart': 'карт', 'moped': 'мопед',
  'motor scooter': 'скутер', 'motorcycle, bike': 'мотоцикл', 'pick, plectrum': 'медиатор',
  'honeycomb': 'соты', 'lion': 'лев', 'cougar': 'пума', 'lynx': 'рысь', 'leopard': 'леопард',
  'snow leopard': 'снежный барс', 'jaguar': 'ягуар', 'tiger': 'тигр', 'cheetah': 'гепард',
  'zebra': 'зебра', 'horse': 'лошадь', 'Arabian camel': 'верблюд', 'elephant': 'слон',
  'hippopotamus': 'бегемот', 'rhinoceros': 'носорог', 'ox': 'вол', 'water buffalo': 'буйвол',
  'ram, tup': 'баран', 'ibex': 'козерог', 'bighorn': 'барановый горный козёл', 'gorilla': 'горилла',
  'chimpanzee': 'шимпанзе', 'orangutan': 'орангутан', 'gibbon': 'гиббон', 'guenon': 'мартышка',
  'macaque': 'макак', 'langur': 'лангур', 'baboon': 'бабуин', 'mammoth': 'мамонт',
  'meerkat': 'сурикат', 'sloth bear': 'медведь-муравьед', 'ice bear, polar bear': 'белый медведь',
  'brown bear, bruin': 'бурый медведь', 'American black bear': 'чёрный медведь', 'badger': 'барсук',
  'weasel': 'ласка', 'skunk': 'скунс', 'otter': 'выдра', 'fox': 'лиса', 'grey fox': 'серая лиса',
  'Arctic fox, white fox': 'полярная лиса', 'wolf, gray wolf': 'волк', 'timber wolf': 'волк',
  'dingo, warrigal': 'динго', 'collie': 'колли', 'border collie': 'бордер-колли',
  'papillon': 'папийон', 'Dalmatian': 'далматинец', 'weimaraner': 'веймарская легавая',
  'beagle': 'бигль', 'dalmatian': 'далматинец', 'Alaskan malamute': 'маламут',
  'Saint Bernard': 'сенбернар', 'Pomeranian': 'померанский шпиц', 'toy poodle': 'той-пудель',
  'hamster': 'хомяк', 'mouse, computer mouse': 'компьютерная мышь', 'rabbit': 'кролик',
  'hare': 'заяц', 'wood rabbit': 'кролик', 'Angora, Angora rabbit': 'ангорский кролик',
  'squirrel': 'белка', 'chipmunk': 'бурундук', 'guinea pig': 'морская свинка', 'porcupine': 'дикобраз',
  'hedgehog': 'ёж', 'bat': 'летучая мышь', 'koala': 'коала', 'wombat': 'вомбат',
  'platypus': 'утконос', 'eagle': 'орёл', 'vulture': 'гриф', 'falcon': 'сокол',
  'hen': 'курица', 'cock': 'петух', 'ostrich': 'страус', 'flamingo': 'фламинго',
  'pelican': 'пеликан', 'goose': 'гусь', 'drake': 'селезень', 'black swan': 'чёрный лебедь',
  'peacock': 'павлин', 'toucan': 'тукан', 'macaw': 'ара', 'lorikeet': 'лорикет',
  'African grey': 'жако', 'cockatoo': 'какаду', 'puffin': 'тупик', 'chickadee': 'синица',
  'jay': 'сойка', 'magpie': 'сорока', 'water ouzel, dipper': 'олуша', 'kite': 'коршун',
  'crane': 'цапля', 'egret': 'белая цапля', 'heron': 'цапля', 'albatross': 'альбатрос',
  'great white shark': 'белая акула', 'tiger shark': 'тигровая акула', 'hammerhead': 'акула-молот',
  'sturgeon': 'осётр', 'eel': 'угорь', 'coho, coho salmon': 'нерка', 'barracouta': 'барракуда',
  'gar': 'панцирник', 'eel': 'угорь', 'stingray': 'скат', 'barracuda': 'барракуда',
  'loggerhead, loggerhead turtle': 'морская черепаха', 'green turtle': 'зелёная черепаха',
  'mud turtle': 'болотная черепаха', 'box turtle': 'коробчатая черепаха', 'banded gecko': 'геккон',
  'iguana': 'игуана', 'American alligator': 'аллигатор', 'American crocodile': 'крокодил',
  'diamondback': 'гремучая змея', 'sea snake': 'морская змея', 'king cobra': 'королевская кобра',
  'green snake, grass snake': 'уж', 'water snake': 'водяная змея', 'boa constrictor': 'удав',
  'rock python': 'питон', 'Indian cobra': 'индийская кобра', 'sidewinder': 'гремучник',
  'green mamba': 'зелёная мамба', 'European fire salamander': 'саламандра',
  'spotted salamander': 'пятнистая саламандра', 'European green toad': 'жаба',
  'tree frog': 'древесная лягушка', 'tailed frog': 'хвостатая лягушка',
  'bullfrog, Rana catesbeiana': 'жаба-бык', 'spoonbill': 'колпица', 'gallfly': 'галлица',
  'monarch, monarch butterfly': 'бабочка-монарх', 'cabbage butterfly': 'бабочка-капустница',
  'sulphur butterfly': 'белянка', 'lycaenid': 'голубянка', 'ringlet': 'барсук',
  'ladybug': 'божья коровка', 'ground beetle': 'жужелица', 'long-horned beetle': 'усач',
  'leaf beetle': 'листоед', 'dragonfly': 'стрекоза', 'damselfly': 'стрекоза',
  'admiral, Adirondack': 'адмирал (бабочка)', 'grasshopper': 'кузнечик', 'cricket': 'сверчок',
  'mantis': 'богомол', 'walking stick': 'палочник', 'cockroach': 'таракан',
  'cicada': 'цикада', 'leafhopper': 'цикадка', 'lacewing': 'златоглазка', 'dragonfly': 'стрекоза',
  'bee': 'пчела', 'wasp': 'оса', 'hornet': 'шершень', 'ant, emmet': 'муравей',
  'tick': 'клещ', 'spider': 'паук', 'garden spider': 'паук-крестовик', 'black widow': 'чёрная вдова',
  'tarantula': 'птицеед', 'wolf spider': 'паук-волк', 'scorpion': 'скорпион',
  'conch': 'улитка-ракушка', 'snail': 'улитка', 'chiton': 'хитон', 'sea urchin': 'морской ёж',
  'starfish': 'морская звезда', 'jellyfish': 'медуза', 'anemone': 'актиния',
  'brain coral': 'мозговой коралл', 'coral reef': 'коралловый риф', 'cliff dwelling': 'жилище в скале',
  'sponge': 'губка', 'fly': 'муха', 'mushroom': 'гриб', 'coral fungus': 'коралловый гриб',
  'bolete': 'белый гриб', 'ear, spike, capitulum': 'колос', 'toilet tissue': 'туалетная бумага',
  'toilet seat': 'унитаз', 'shower curtain': 'шторка для душа', 'waffle iron': 'вафельница',
  'coffee pot': 'кофейник', 'French press': 'френч-пресс', 'teapot': 'чайник',
  'espresso maker': 'эспрессо-машина', 'plate rack': 'полка для посуды', 'measuring cup': 'мерный стакан',
  'mixing bowl': 'миска', 'ladle': 'половник', 'spatula': 'лопатка', 'frying pan': 'сковородка',
  'wok': 'вок', 'caldron, cauldron': 'котёл', 'Dutch oven': 'жаровня', 'rotisserie': 'вертел',
  'corkscrew, bottle screw': 'штопор', 'beer glass': 'пивной бокал', 'carafe': 'графин',
  'soda bottle': 'бутылка газировки', 'Popsicle': 'эскимо', 'ice cream, icecream': 'мороженое',
  'ice lolly, lolly': 'мороженое на палочке', 'chocolate sauce': 'шоколадный соус',
  'dough': 'тесто', 'crayfish': 'рак', 'American lobster': 'омар', 'spiny lobster': 'лангуст',
  'Dungeness crab': 'краб-стригун', 'king crab': 'камчатский краб', 'rock crab': 'скальный краб',
  'fiddler crab': 'манящий краб', 'hermit crab': 'краб-отшельник', 'oyster': 'устрица',
  'mussel': 'мидия', 'cockle': 'моллюск', 'scallop': 'гребешок', 'abalone': 'морское ушко',
  'snail': 'улитка', 'French fries': 'картофель фри', 'hot dog': 'хот-дог',
  'hot pot': 'хот-пот', 'guacamole': 'гуакамоле', 'consomme': 'бульон', 'hot pot': 'горшочек',
  'burrito': 'буррито', 'carbonara': 'карбонара', 'pizza': 'пицца', 'meat loaf': 'мясной хлеб',
  'mashed potato': 'картофельное пюре', 'spaghetti squash': 'спагетти-тыква', 'spaghetti': 'спагетти',
  'zucchini': 'кабачок', 'cucumber': 'огурец', 'artichoke': 'артишок', 'bell pepper': 'болгарский перец',
  'cardoon': 'кардун', 'mushroom, toadstool': 'гриб', 'button mushroom': 'шампиньон',
  'head cabbage': 'капуста', 'broccoli': 'брокколи', 'cauliflower': 'цветная капуста',
  'zucchini, courgette': 'кабачок', 'spaghetti squash': 'спагетти-тыква', 'acorn squash': 'тыква-жёлудь',
  'butternut squash': 'тыква мускатная', 'cucumber, cuke': 'огурец', 'artichoke': 'артишок',
  'bell pepper': 'болгарский перец', 'cardoon': 'артишок', 'green mamba': 'мамба',
  'corn': 'кукуруза', 'ear, spike': 'колос', 'olive': 'олива', 'honeycomb': 'соты',
  'nipple': 'сосок', 'pomegranate': 'гранат', 'jackfruit': 'джекфрут', 'custard apple': 'черемуха',
  'fig': 'фига', 'hip, rosehip': 'шиповник', 'ear, spike': 'колосок', 'corn': 'кукуруза',
  'rapeseed': 'рапс', 'potpie': 'пирог', 'burrito': 'буррито', 'cheeseburger': 'бургер',
  'hot dog, hotdog': 'хот-дог', 'French loaf': 'французский батон', 'pretzel': 'крендель',
  'bagel, beigel': 'бублик', 'trifle': 'трайфл', 'ice cream': 'мороженое',
  'ice lolly': 'мороженое на палочке', 'choke': 'пробка', 'swab': 'тампон', 'popsicle': 'эскимо',
  'eggnog': 'яичный крем', 'red wine': 'красное вино', 'vodka': 'водка',
  'water bottle': 'бутылка воды', 'beer glass': 'пиво', 'kettle': 'чайник',
  'wine bottle': 'винная бутылка', 'goblet': 'кубок', 'cocktail shaker': 'шейкер',
  'mosque': 'мечеть', 'stupa': 'ступа', 'castle': 'замок', 'church': 'церковь',
  'bell cote': 'колокольня', 'barn': 'амбар', 'boathouse': 'лодочная станция',
  'steel arch bridge': 'арочный мост', 'suspension bridge': 'висячий мост',
  'pier': 'пирс', 'dam, dike': 'плотина', 'breakwater': 'волнорез', 'dock': 'док',
  'lakeside': 'берег озера', 'seashore': 'берег моря', 'sandbar': 'отмель',
  'volcano': 'вулкан', 'promontory': 'мыс', 'valley, vale': 'долина',
  'alp': 'альпийский луг', 'cliff': 'утёс', 'canyon, gorge': 'ущелье',
  'rocky shore': 'скалистый берег', 'coral reef': 'коралловый риф', 'atoll': 'атолл',
  'breakwater, groin': 'волнорез', 'sandbar': 'песчаная коса', 'lakeside': 'озеро',
};
const SUB = {
  'dog': 'собака', 'cat': 'кот', 'bird': 'птица', 'fish': 'рыба', 'car': 'машина',
  'truck': 'грузовик', 'bus': 'автобус', 'train': 'поезд', 'plane': 'самолёт',
  'boat': 'лодка', 'ship': 'корабль', 'house': 'дом', 'building': 'здание',
  'tree': 'дерево', 'flower': 'цветок', 'food': 'еда', 'fruit': 'фрукт',
  'cake': 'торт', 'coffee': 'кофе', 'tea': 'чай', 'wine': 'вино', 'beer': 'пиво',
  'book': 'книга', 'phone': 'телефон', 'clock': 'часы', 'shoe': 'обувь', 'hat': 'шляпа',
  'chair': 'стул', 'table': 'стол', 'door': 'дверь', 'window': 'окно',
  'guitar': 'гитара', 'piano': 'пианино', 'drum': 'барабан', 'butterfly': 'бабочка',
  'spider': 'паук', 'bee': 'пчела', 'turtle': 'черепаха', 'snake': 'змея',
  'frog': 'лягушка', 'lizard': 'ящерица', 'monkey': 'обезьяна', 'bear': 'медведь',
  'wolf': 'волк', 'fox': 'лиса', 'tiger': 'тигр', 'lion': 'лев', 'elephant': 'слон',
  'zebra': 'зебра', 'horse': 'лошадь', 'sheep': 'овца', 'cow': 'корова',
  'pizza': 'пицца', 'burger': 'бургер', 'sandwich': 'сэндвич', 'bread': 'хлеб',
  'cheese': 'сыр', 'egg': 'яйцо', 'apple': 'яблоко', 'orange': 'апельсин',
  'banana': 'банан', 'grape': 'виноград', 'strawberry': 'клубника', 'lemon': 'лимон',
  'watermelon': 'арбуз', 'mushroom': 'гриб', 'mountain': 'гора', 'beach': 'пляж',
  'lake': 'озеро', 'ocean': 'океан', 'sea': 'море', 'river': 'река', 'island': 'остров',
  'bridge': 'мост', 'castle': 'замок', 'church': 'церковь', 'tower': 'башня',
  'watch': 'часы', 'lamp': 'лампа', 'desk': 'письменный стол', 'sofa': 'диван',
  'bed': 'кровать', 'screen': 'экран', 'camera': 'камера', 'keyboard': 'клавиатура',
};

function translate(label) {
  if (RU[label]) return RU[label];
  const first = label.split(',')[0].trim();
  if (RU[first]) return RU[first];
  const lower = first.toLowerCase();
  for (const key of Object.keys(SUB)) {
    if (lower.includes(key)) return SUB[key];
  }
  return first;
}

let model = null;
let currentObjectUrl = null;

async function loadModel() {
  try {
    await new Promise((resolve, reject) => {
      if (window.tf && window.mobilenet) return resolve();
      const t = setTimeout(() => reject(new Error('timeout')), 20000);
      const check = setInterval(() => {
        if (window.tf && window.mobilenet) { clearInterval(check); clearTimeout(t); resolve(); }
      }, 100);
    });
    el.status.textContent = 'Загружаю модель (~15 МБ, один раз)…';
    model = await mobilenet.load({ version: 2, alpha: 1.0 });
    el.status.textContent = 'Готово · нейросеть активна';
    el.status.classList.add('ready');
  } catch (e) {
    el.status.textContent = 'Нужен интернет для первой загрузки модели';
  }
}

function pickFile(capture) {
  el.fileInput.capture = capture;
  el.fileInput.click();
}

async function classifyFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
  currentObjectUrl = URL.createObjectURL(file);

  el.resultCard.classList.remove('hidden');
  el.preview.src = currentObjectUrl;
  el.results.innerHTML = '';
  el.loader.classList.remove('hidden');

  await new Promise((r) => { if (el.preview.complete) r(); else el.preview.onload = r; });

  if (!model) { loadModel().then(run); return; }
  run();

  async function run() {
    try {
      const results = await model.classify(el.preview, 3);
      el.loader.classList.add('hidden');
      renderResults(results);
      saveToHistory(currentObjectUrl, results[0]);
    } catch (err) {
      el.loader.classList.add('hidden');
      el.results.innerHTML = '<p class="muted">Не удалось распознать изображение. Попробуйте другое фото.</p>';
    }
  }
}

function renderResults(results) {
  el.results.innerHTML = '';
  results.forEach((r, i) => {
    const name = translate(r.className);
    const pct = Math.round(r.probability * 100);
    const item = document.createElement('div');
    item.className = 'result-item';
    item.innerHTML = `
      <div class="result-row">
        <span class="result-name">${i === 0 ? '🏆 ' : ''}${name}</span>
        <span class="result-prob">${pct}%</span>
      </div>
      <div class="bar-track"><div class="bar-fill" data-w="${pct}"></div></div>`;
    el.results.appendChild(item);
  });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.results.querySelectorAll('.bar-fill').forEach((b) => { b.style.width = b.dataset.w + '%'; });
    });
  });
}

function saveToHistory(thumbUrl, top) {
  let history = [];
  try { history = JSON.parse(localStorage.getItem('history') || '[]'); } catch (e) {}
  history.unshift({ label: translate(top.className), prob: Math.round(top.probability * 100), thumb: thumbUrl, ts: Date.now() });
  history = history.slice(0, 20);
  localStorage.setItem('history', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  let history = [];
  try { history = JSON.parse(localStorage.getItem('history') || '[]'); } catch (e) {}
  if (!history.length) {
    el.history.innerHTML = '<p class="muted">Пока пусто — распознайте первое фото.</p>';
    el.btnClear.classList.add('hidden');
    return;
  }
  el.btnClear.classList.remove('hidden');
  el.history.innerHTML = history.map((h) => `
    <div class="history-item">
      <img class="history-thumb" src="${h.thumb}" alt="" />
      <div class="history-info">
        <div class="history-label">${h.label}</div>
        <div class="history-meta">${new Date(h.ts).toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · ${h.prob}%</div>
      </div>
    </div>`).join('');
}

el.btnCamera.addEventListener('click', () => pickFile('environment'));
el.btnGallery.addEventListener('click', () => pickFile(undefined));
el.fileInput.addEventListener('change', (e) => classifyFile(e.target.files[0]));
el.btnRetry.addEventListener('click', () => {
  el.resultCard.classList.add('hidden');
  el.fileInput.value = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
el.btnClear.addEventListener('click', () => {
  localStorage.removeItem('history');
  renderHistory();
});

renderHistory();
loadModel();
