BIODIVERSIDADE LOCAL — PROTÓTIPO
=================================

O QUE É
-------
Protótipo navegável de uma plataforma educativa sobre a biodiversidade da Caatinga brasileira.

COMO ABRIR
----------
1. Extraia a pasta "biodiversidade-local".
2. Abra a pasta no Visual Studio Code.
3. Abra o arquivo index.html no navegador.
   Recomendado: instalar a extensão "Live Server" no VS Code e clicar em
   "Go Live" para navegar pelo site localmente.

PÁGINAS
-------
index.html       Página inicial
catalogo.html    Catálogo com busca e filtros
especie.html     Ficha dinâmica de espécie (recebe ?id=...)
mapa.html        Mapa demonstrativo com Leaflet / OpenStreetMap
observatorio.html Painel de indicadores do catálogo demonstrativo
contribua.html   Formulário simulado de observação
sobre.html       Apresentação do projeto e fontes de consulta

TECNOLOGIAS
-----------
HTML, CSS, JavaScript, Leaflet e OpenStreetMap.
Google Fonts e imagens externas são carregadas pela internet.

IMPORTANTE SOBRE OS DADOS
-------------------------
Este é um PROTÓTIPO. Os dados, indicadores e pontos do mapa são demonstrativos.
O mapa não apresenta ocorrências científicas verificadas. O formulário não envia
nem armazena dados. As fichas precisam de revisão taxonômica, checagem de
distribuição e referências específicas antes de qualquer uso como base científica.

Algumas imagens são ilustrativas e vêm de URLs externas do Unsplash; podem ser
substituídas por fotografias próprias ou imagens com licença adequada e crédito.

FONTES PARA PESQUISA
--------------------
Ministério do Meio Ambiente: https://www.gov.br/mma/pt-br/assuntos/biodiversidade-e-biomas/biomas-e-ecossistemas/biomas/caatinga
SiBBr: https://www.sibbr.gov.br/
Flora e Funga do Brasil: https://floradobrasil.jbrj.gov.br/
ICMBio: https://www.icmbio.gov.br/portal/

PRÓXIMOS PASSOS POSSÍVEIS
-------------------------
- Criar banco de dados e autenticação com Supabase.
- Conectar catálogo a fontes científicas.
- Implementar envio real de fotos e revisão de registros.
- Substituir pontos ilustrativos por dados de ocorrência confiáveis.
- Adicionar créditos e licenças de todas as imagens.


IMAGENS DA CAATINGA
As fotografias do protótipo foram substituídas por arquivos do Wikimedia Commons
com identificação de local/bioma nas respectivas páginas de origem. Elas são
carregadas pela internet (é necessário estar conectado). Os créditos e licenças
estão na página "Sobre o projeto".

Importante: quando uma ficha usa uma foto de paisagem, a foto representa o
habitat e NÃO confirma a identificação daquela espécie. As fichas ainda são
demonstrativas e precisam de revisão científica antes de uma publicação.


ATUALIZAÇÃO DA FICHA DE ESPÉCIES
As fichas individuais foram redesenhadas como uma enciclopédia eletrônica de campo,
com inspiração em interfaces de Pokédex (sem copiar elementos ou marcas de Pokémon).
As fotografias são individualizadas por organismo e as fontes são abertas pelo botão
"Fonte da fotografia" em cada ficha.

Fontes de fotografias (Wikimedia Commons):
- Tatu-peba: https://commons.wikimedia.org/wiki/File:Euphractus_sexcinctus.jpg
- Asa-branca: https://commons.wikimedia.org/wiki/File:Patagioenas_picazuro.jpg
- Carcará (registro de Araci, Bahia): https://commons.wikimedia.org/wiki/File:Ave_Carcar%C3%A1.jpg
- Iguana do Sertão baiano: https://commons.wikimedia.org/wiki/Category:Iguana_iguana_in_Brazil
- Mandacaru: https://commons.wikimedia.org/wiki/Category:Cereus_jamacaru
- Umbuzeiro (registro da zona rural de Araci, Bahia): https://commons.wikimedia.org/wiki/File:%C3%81rvore_Umbzeiro.jpg
- Coruja-buraqueira (registros em Caetité, Bahia): https://commons.wikimedia.org/wiki/Category:Athene_cunicularia

Observação: as imagens são referências taxonômicas e registros fotográficos identificados
nas páginas de origem. A localização da fotografia não deve ser confundida com a distribuição
completa da espécie. Consulte a fonte e confirme informações ecológicas antes de uso científico.
