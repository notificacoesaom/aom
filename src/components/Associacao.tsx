
import {
  History,
  Target,
  Eye,
  Users,
  Bird,
  Heart,
  ShieldCheck,
  Handshake,
  GraduationCap,
  Award,
  Scale,
  Leaf,
  MapPin,
  Lightbulb,
  BookOpen,
} from "lucide-react";

const valores = [
  {
    icon: Bird,
    titulo: "Paixão pela ornitologia",
    texto:
      "Valorizar o gosto pelas aves e o conhecimento das suas características, promovendo a ornitologia enquanto atividade de interesse associativo, cultural, educativo e científico.",
  },
  {
    icon: Heart,
    titulo: "Ética, responsabilidade e bem-estar animal",
    texto:
      "Promover práticas de criação responsáveis, garantindo o respeito pelas necessidades das aves, pela sua saúde e pelo seu bem-estar, em conformidade com a legislação aplicável.",
  },
  {
    icon: Handshake,
    titulo: "Associativismo, união e companheirismo",
    texto:
      "Cultivar relações de amizade, solidariedade, respeito mútuo e entreajuda, reconhecendo que o crescimento da Associação depende do envolvimento e do contributo de todos.",
  },
  {
    icon: GraduationCap,
    titulo: "Conhecimento e aprendizagem contínua",
    texto:
      "Incentivar a formação, a atualização de conhecimentos técnicos e científicos e a partilha de experiências entre criadores, valorizando a aprendizagem intergeracional.",
  },
  {
    icon: Award,
    titulo: "Qualidade e excelência",
    texto:
      "Incentivar a melhoria contínua das práticas de criação, a valorização do mérito dos associados e a qualidade das atividades e eventos promovidos pela Associação.",
  },
  {
    icon: ShieldCheck,
    titulo: "Transparência e integridade",
    texto:
      "Assegurar uma gestão associativa responsável, participativa e transparente, pautada pela honestidade, pelo rigor e pelo respeito pelos compromissos assumidos.",
  },
  {
    icon: Handshake,
    titulo: "Cooperação e abertura à comunidade",
    texto:
      "Fortalecer as relações com associações congéneres, federações, autarquias, instituições educativas e outros parceiros, promovendo a inclusão e o envolvimento da comunidade.",
  },
  {
    icon: Lightbulb,
    titulo: "Inovação e sustentabilidade",
    texto:
      "Modernizar os processos organizacionais, utilizar responsavelmente os recursos e desenvolver estratégias que garantam a continuidade e o crescimento sustentável da Associação.",
  },
  {
    icon: MapPin,
    titulo: "Identidade e valorização do território",
    texto:
      "Honrar a história da Associação e as suas raízes montemorenses, contribuindo para a valorização do património associativo e para a projeção de Montemor-o-Novo e do Alentejo.",
  },
];

export default function Associacao() {
  return (
    <div id="associacao" className="bg-background py-16 md:py-24">
      <div className="container-page space-y-20 md:space-y-28">

        {/* História */}
        <section>
          <div className="mb-8 flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
              <History className="h-8 w-8" />
            </span>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-primary">
                Desde 2005
              </span>
              <h2 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">
                A Nossa História
              </h2>
            </div>
          </div>

          <div className="max-w-5xl space-y-5 text-lg leading-relaxed text-muted-foreground md:text-xl">
            <p>
              A Associação Ornitológica Montemorense (AOM) nasceu a 4 de outubro
              de 2005, da vontade de um grupo de criadores de aves, maioritariamente
              dedicados à criação de canários, que partilhavam a mesma paixão pela
              ornitologia e o desejo de criar uma estrutura associativa que
              promovesse a união, a cooperação e a partilha de conhecimentos
              entre criadores.
            </p>

            <p>
              Nesse dia, no Cartório Notarial de Montemor-o-Novo, foi assinada
              a escritura de constituição da Associação, dando início a um
              projeto que viria a contribuir para a dinamização e valorização
              da atividade ornitológica no concelho.
            </p>

            <p>
              De acordo com os registos históricos da Associação, os primeiros
              estatutos foram elaborados pelos sócios fundadores João José
              Neves Serrano, Nuno Miguel, Fernando Casa Branca, Custódio Agua
              Mel, Alvito e Laranjo. Foram também os fundadores que, através de
              um processo participado de apresentação e seleção de propostas,
              escolheram o emblema representativo da Associação.
            </p>

            <p>
              Desde a sua fundação, a AOM tem procurado constituir-se como um
              espaço de encontro, convívio, aprendizagem e partilha de
              experiências entre criadores e amantes de aves, beneficiando do
              apoio da Câmara Municipal de Montemor-o-Novo, nomeadamente
              através da cedência de instalações para o funcionamento da sua sede.
            </p>

            <p>
              Mais de duas décadas após a sua fundação, a Associação assume
              uma nova etapa de desenvolvimento, assente na modernização da
              sua estrutura organizacional, na formação dos associados, na
              dinamização de eventos, no estabelecimento de parcerias e numa
              maior abertura à comunidade.
            </p>

            <p>
              A realização da primeira Exposição Ornitológica Nacional MorAves
              2026 constitui um marco importante neste percurso, reforçando a
              afirmação da Associação no panorama ornitológico nacional e
              contribuindo para a promoção de Montemor-o-Novo e do Alentejo
              enquanto territórios de valorização da ornitologia.
            </p>

            <p>
              Honrando o legado dos seus fundadores, a AOM olha para o futuro
              com ambição, espírito de cooperação e vontade de continuar a
              crescer, preservando a essência associativa que esteve na sua origem.
            </p>
          </div>
        </section>

        {/* Missão e Visão */}
        <section>
          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Quem somos e para onde caminhamos
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              A Nossa Identidade
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Os princípios que orientam a Associação Ornitológica
              Montemorense e definem o seu papel na comunidade ornitológica.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">

            {/* Missão */}
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Target className="h-8 w-8" />
              </span>

              <h3 className="mb-5 text-2xl font-bold text-foreground">
                A Nossa Missão
              </h3>

              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Promover, desenvolver e valorizar a ornitologia nas suas
                  diferentes vertentes, incentivando uma criação de aves ética,
                  responsável e sustentada em conhecimentos técnicos e
                  científicos, tendo como princípios fundamentais o respeito
                  e o bem-estar animal.
                </p>

                <p>
                  A Associação Ornitológica Montemorense assume o compromisso
                  de apoiar os seus associados, fomentar a partilha de
                  conhecimentos e experiências, proporcionar oportunidades de
                  formação e dinamizar iniciativas que contribuam para a
                  qualidade da criação, a divulgação da ornitologia e o
                  fortalecimento do movimento associativo.
                </p>

                <p>
                  Pretende igualmente contribuir para a sensibilização da
                  comunidade, em particular das gerações mais jovens, para o
                  respeito pelas aves, pela natureza e pela biodiversidade,
                  promovendo a educação ambiental e a cidadania responsável.
                </p>
              </div>
            </div>

            {/* Visão */}
            <div className="rounded-2xl border border-border bg-card p-7 shadow-sm md:p-9">
              <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Eye className="h-8 w-8" />
              </span>

              <h3 className="mb-5 text-2xl font-bold text-foreground">
                A Nossa Visão
              </h3>

              <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
                <p>
                  Ser uma associação de referência no panorama ornitológico
                  regional e nacional, reconhecida pela qualidade das suas
                  iniciativas, pelo dinamismo dos seus associados, pela
                  competência técnica, pela inovação e pelo compromisso com
                  o bem-estar animal.
                </p>

                <p>
                  Ambicionamos construir uma associação moderna, participativa,
                  inclusiva e sustentável, capaz de valorizar a experiência
                  dos criadores, acolher novos associados, estabelecer redes
                  de cooperação nacionais e internacionais e contribuir para
                  a divulgação da ornitologia.
                </p>

                <p>
                  Pretendemos, ainda, afirmar Montemor-o-Novo e o Alentejo
                  como territórios de referência na promoção da atividade
                  ornitológica, através da organização de exposições,
                  encontros, iniciativas formativas e projetos de
                  envolvimento comunitário.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section>
          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              Os princípios que nos orientam
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Os Nossos Valores
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              A identidade da Associação Ornitológica Montemorense assenta
              num conjunto de valores que orientam a sua atuação, as suas
              decisões e a relação com os associados e com a comunidade.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {valores.map(({ icon: Icon, titulo, texto }) => (
              <div
                key={titulo}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md md:p-7"
              >
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-6 w-6" />
                </span>

                <h3 className="mb-3 text-xl font-bold leading-snug text-foreground">
                  {titulo}
                </h3>

                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  {texto}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Compromisso com o futuro */}
        <section>
          <div className="overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-lg md:p-12">
            <div className="mx-auto max-w-4xl text-center">
              <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-primary-foreground/10">
                <Leaf className="h-9 w-9" />
              </span>

              <span className="text-sm font-bold uppercase tracking-widest text-primary-foreground/70">
                Olhamos em frente
              </span>

              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                O Nosso Compromisso com o Futuro
              </h2>

              <div className="mt-7 space-y-5 text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
                <p>
                  Preservar a nossa história, valorizar quem a construiu e
                  criar condições para que novas gerações de criadores
                  encontrem na Associação Ornitológica Montemorense um
                  espaço de pertença, aprendizagem, amizade e crescimento.
                </p>

                <p>
                  Queremos continuar a construir uma associação de todos
                  e para todos, onde a paixão pelas aves se alia ao
                  conhecimento, à responsabilidade e ao espírito associativo.
                </p>
              </div>

              <p className="mt-9 border-t border-primary-foreground/20 pt-7 text-xl font-bold md:text-2xl">
                Juntos, fazemos crescer a ornitologia.
                <br />
                Juntos, construímos o futuro da AOM.
              </p>
            </div>
          </div>
        </section>

        {/* Órgãos Sociais */}
        <section>
          <div className="mb-10">
            <span className="text-sm font-bold uppercase tracking-widest text-primary">
              A estrutura da Associação
            </span>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Órgãos Sociais
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Conheça os membros responsáveis pelos diferentes órgãos da
              Associação Ornitológica Montemorense.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Direção */}
            <div className="rounded-2xl border border-border bg-muted p-7 md:p-8">
              <h3 className="mb-6 border-b border-primary/20 pb-4 text-2xl font-bold text-foreground">
                Direção
              </h3>

              <ul className="space-y-5 text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Liberata Borralho</strong>
                  <span className="block text-base">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Nelson Coelho</strong>
                  <span className="block text-base">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Joaquim Reis</strong>
                  <span className="block text-base">Tesoureiro</span>
                </li>
                <li>
                  <strong className="text-foreground">Manuel Pereira</strong>
                  <span className="block text-base">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Daniel Teixeira</strong>
                  <span className="block text-base">1.º Suplente</span>
                </li>
                <li>
                  <strong className="text-foreground">Ricardo Gonçalves</strong>
                  <span className="block text-base">2.º Suplente</span>
                </li>
              </ul>
            </div>

            {/* Assembleia Geral */}
            <div className="rounded-2xl border border-border bg-muted p-7 md:p-8">
              <h3 className="mb-6 border-b border-primary/20 pb-4 text-2xl font-bold text-foreground">
                Assembleia Geral
              </h3>

              <ul className="space-y-5 text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Ricardo Pinto</strong>
                  <span className="block text-base">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Pedro Pereira</strong>
                  <span className="block text-base">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Andreia Fernandes</strong>
                  <span className="block text-base">Secretária</span>
                </li>
              </ul>
            </div>

            {/* Conselho Fiscal */}
            <div className="rounded-2xl border border-border bg-muted p-7 md:p-8">
              <h3 className="mb-6 border-b border-primary/20 pb-4 text-2xl font-bold text-foreground">
                Conselho Fiscal
              </h3>

              <ul className="space-y-5 text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">João Serrano</strong>
                  <span className="block text-base">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">José Alvito</strong>
                  <span className="block text-base">Relator</span>
                </li>
                <li>
                  <strong className="text-foreground">Fernando Branca</strong>
                  <span className="block text-base">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Luis Lérias</strong>
                  <span className="block text-base">Suplente</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
