/* Dados de demonstração. Revise nomes, distribuição, status e fontes antes de publicar como conteúdo científico. */
const speciesData = [
  {
    id:"tatu-peba", name:"Tatu-peba", scientific:"Euphractus sexcinctus", group:"Mamíferos",
    description:"Mamífero conhecido pela carapaça formada por placas e pelo hábito de escavar. É uma espécie de ampla distribuição na América do Sul e pode ocorrer em ambientes da Caatinga.",
    habitat:"Áreas abertas, formações savânicas e ambientes com solo adequado para escavação.",
    diet:"Onívora; pode consumir invertebrados, pequenos vertebrados, frutos e outros recursos.",
    curiosity:"As garras fortes ajudam na escavação de tocas e na busca por alimento.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Euphractus_sexcinctus.jpg?width=1400",
    alt:"Tatu-peba, Euphractus sexcinctus", status:"Exemplo de ficha"
  },
  {
    id:"asa-branca", name:"Asa-branca", scientific:"Patagioenas picazuro", group:"Aves",
    description:"Pomba de grande porte reconhecida pela faixa clara na asa, visível especialmente durante o voo. É encontrada em diferentes ambientes do Brasil.",
    habitat:"Áreas abertas, bordas de mata, áreas rurais e ambientes urbanos arborizados.",
    diet:"Principalmente sementes e frutos.",
    curiosity:"Seu nome popular está relacionado à faixa branca que se destaca na asa.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Patagioenas_picazuro.jpg?width=1000",
    alt:"Asa-branca, Patagioenas picazuro", status:"Exemplo de ficha"
  },
  {
    id:"carcara", name:"Carcará", scientific:"Caracara plancus", group:"Aves",
    description:"Ave de rapina facilmente reconhecida pela face alaranjada e pelo comportamento oportunista. Alimenta-se de diferentes recursos e é comum em paisagens abertas.",
    habitat:"Campos, áreas rurais, savanas, bordas de ambientes florestais e áreas alteradas.",
    diet:"Oportunista; consome pequenos animais, carcaças e outros alimentos disponíveis.",
    curiosity:"Apesar de ser uma ave de rapina, também pode caminhar pelo solo em busca de alimento.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Ave_Carcar%C3%A1.jpg?width=1400",
    alt:"Carcará fotografado em Araci, Bahia", status:"Exemplo de ficha"
  },
  {
    id:"iguana-verde", name:"Iguana-verde", scientific:"Iguana iguana", group:"Répteis",
    description:"Lagarto de grande porte registrado na Caatinga do Nordeste brasileiro. Possui corpo robusto e utiliza áreas com abrigo e vegetação.",
    habitat:"Ambientes com vegetação e áreas abertas da Caatinga nordestina.",
    diet:"Onívora, incluindo frutos, invertebrados, ovos e pequenos animais.",
    curiosity:"A fotografia usada nesta ficha foi registrada no Nordeste brasileiro, em ambiente de Caatinga.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Iguana_do_Sert%C3%A3o_baiano.JPG?width=1400",
    alt:"Iguana fotografada no sertão baiano", status:"Exemplo de ficha"
  },
  {
    id:"mandacaru", name:"Mandacaru", scientific:"Cereus jamacaru", group:"Plantas",
    description:"Cacto colunar característico de paisagens da Caatinga. Seus caules verdes realizam fotossíntese e armazenam água, uma adaptação importante a ambientes secos.",
    habitat:"Ambientes semiáridos, áreas rochosas e formações da Caatinga.",
    diet:"Não se aplica. Planta fotossintetizante.",
    curiosity:"Suas flores grandes abrem geralmente à noite e podem atrair polinizadores noturnos.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Mandacaru_%28%C3%A1rvore%29.jpg?width=1400",
    alt:"Mandacaru, Cereus jamacaru", status:"Exemplo de ficha"
  },
  {
    id:"umbuzeiro", name:"Umbuzeiro", scientific:"Spondias tuberosa", group:"Plantas",
    description:"Árvore nativa do Brasil associada ao semiárido. Possui estruturas subterrâneas que armazenam água e são conhecidas popularmente como xilopódios.",
    habitat:"Caatinga e outras formações do semiárido nordestino.",
    diet:"Não se aplica. Planta fotossintetizante.",
    curiosity:"Seus frutos, os umbus, são importantes na alimentação humana e de animais.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/%C3%81rvore_Umbzeiro.jpg?width=1400",
    alt:"Umbuzeiro fotografado na zona rural de Araci, Bahia", status:"Exemplo de ficha"
  },
  {
    id:"coruja-buraqueira", name:"Coruja-buraqueira", scientific:"Athene cunicularia", group:"Aves",
    description:"Coruja de hábitos principalmente diurnos e crepusculares, conhecida por utilizar tocas no solo como abrigo e local de reprodução. Há registros fotográficos da espécie em Caetité, Bahia.",
    habitat:"Áreas abertas, pastagens, campos e ambientes semiáridos com solo adequado para escavação.",
    diet:"Carnívora; captura insetos, pequenos roedores e outros pequenos animais.",
    curiosity:"Ao contrário de muitas corujas, pode ser observada ativa durante o dia.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Athene_cunicularia_in_Caetit%C3%A9.jpg?width=1400",
    alt:"Coruja-buraqueira fotografada em Caetité, Bahia", status:"Registro fotográfico de Caetité, Bahia"
  }

];

const mapPoints = [
  {name:"Norte da Bahia", place:"Bahia", coords:[-10.2,-40.2], note:"Ponto ilustrativo de exploração"},
  {name:"Região do Cariri", place:"Ceará", coords:[-7.3,-39.4], note:"Ponto ilustrativo de exploração"},
  {name:"Sertão paraibano", place:"Paraíba", coords:[-7.1,-37.2], note:"Ponto ilustrativo de exploração"},
  {name:"Vale do São Francisco", place:"Pernambuco", coords:[-8.5,-39.5], note:"Ponto ilustrativo de exploração"},
  {name:"Interior do Piauí", place:"Piauí", coords:[-7.8,-42.1], note:"Ponto ilustrativo de exploração"}
];