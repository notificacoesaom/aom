
import { History, Target, Users } from "lucide-react";

export default function Associacao() {
  return (
    <div id="associacao" className="py-16 md:py-24 bg-background">
      <div className="container-page space-y-20 md:space-y-24">

        {/* 1. História e Quem Somos */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <History className="h-8 w-8 text-primary shrink-0" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A Nossa História
            </h2>
          </div>

          <div className="max-w-4xl">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              A Associação Ornitológica Montemorense (AOM) nasceu a 4 de outubro de 2005, da vontade de um grupo de criadores de aves, maioritariamente dedicados à criação de canários, que partilhavam a mesma paixão pela ornitologia e o desejo de criar uma estrutura associativa que promovesse a união, a cooperação e a partilha de conhecimentos entre criadores.
Nesse dia, no Cartório Notarial de Montemor-o-Novo, foi assinada a escritura de constituição da Associação, dando início a um projeto que viria a contribuir para a dinamização e valorização da atividade ornitológica no concelho.
De acordo com os registos históricos da Associação, os primeiros estatutos foram elaborados pelos sócios fundadores João José Neves Serrano, Nuno Miguel, Fernando Casa Branca, Custódio Agua Mel, Alvito e Laranjo. Foram também os fundadores que, através de um processo participado de apresentação e seleção de propostas, escolheram o emblema representativo da Associação.
Desde a sua fundação, a AOM tem procurado constituir-se como um espaço de encontro, convívio, aprendizagem e partilha de experiências entre criadores e amantes de aves, beneficiando do apoio da Câmara Municipal de Montemor-o-Novo, nomeadamente através da cedência de instalações para o funcionamento da sua sede.
Mais de duas décadas após a sua fundação, a Associação assume uma nova etapa de desenvolvimento, assente na modernização da sua estrutura organizacional, na formação dos associados, na dinamização de eventos, no estabelecimento de parcerias e numa maior abertura à comunidade.
A realização da primeira Exposição Ornitológica Nacional MorAves 2026 constitui um marco importante neste percurso, reforçando a afirmação da Associação no panorama ornitológico nacional e contribuindo para a promoção de Montemor-o-Novo e do Alentejo enquanto territórios de valorização da ornitologia.
Honrando o legado dos seus fundadores, a AOM olha para o futuro com ambição, espírito de cooperação e vontade de continuar a crescer, preservando a essência associativa que esteve na sua origem.
            </p>
          </div>
        </section>

        {/* 2. Missão, Visão e Valores */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              A Nossa Identidade
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Os princípios que orientam a Associação Ornitológica Montemorense.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

            {/* Missão */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Target className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Missão
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
               Promover, desenvolver e valorizar a ornitologia nas suas diferentes vertentes, incentivando uma criação de aves ética, responsável e sustentada em conhecimentos técnicos e científicos, tendo como princípios fundamentais o respeito e o bem-estar animal.
A Associação Ornitológica Montemorense assume o compromisso de apoiar os seus associados, fomentar a partilha de conhecimentos e experiências, proporcionar oportunidades de formação e dinamizar iniciativas que contribuam para a qualidade da criação, a divulgação da ornitologia e o fortalecimento do movimento associativo.
Pretende igualmente contribuir para a sensibilização da comunidade, em particular das gerações mais jovens, para o respeito pelas aves, pela natureza e pela biodiversidade, promovendo a educação ambiental e a cidadania responsável.
              </p>
            </div>

            {/* Visão */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Target className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Visão
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
               Ser uma associação de referência no panorama ornitológico regional e nacional, reconhecida pela qualidade das suas iniciativas, pelo dinamismo dos seus associados, pela competência técnica, pela inovação e pelo compromisso com o bem-estar animal.
Ambicionamos construir uma associação moderna, participativa, inclusiva e sustentável, capaz de valorizar a experiência dos criadores, acolher novos associados, estabelecer redes de cooperação nacionais e internacionais e contribuir para a divulgação da ornitologia.
Pretendemos, ainda, afirmar Montemor-o-Novo e o Alentejo como territórios de referência na promoção da atividade ornitológica, através da organização de exposições, encontros, iniciativas formativas e projetos de envolvimento comunitário.
              </p>
            </div>

            {/* Valores */}
            <div className="p-7 md:p-8 rounded-2xl bg-card border border-border shadow-sm">
              <Users className="h-10 w-10 text-primary mb-5" />

              <h3 className="font-bold text-2xl mb-4 text-foreground">
                Valores
              </h3>

              <p className="text-lg text-muted-foreground leading-relaxed">
               A identidade da Associação Ornitológica Montemorense assenta num conjunto de valores que orientam a sua atuação, as suas decisões e a relação com os associados e com a comunidade.
Paixão pela ornitologia — Valorizar o gosto pelas aves e o conhecimento das suas características, promovendo a ornitologia enquanto atividade de interesse associativo, cultural, educativo e científico.
Ética, responsabilidade e bem-estar animal — Promover práticas de criação responsáveis, garantindo o respeito pelas necessidades das aves, pela sua saúde e pelo seu bem-estar, em conformidade com a legislação aplicável.
Associativismo, união e companheirismo — Cultivar relações de amizade, solidariedade, respeito mútuo e entreajuda, reconhecendo que o crescimento da Associação depende do envolvimento e do contributo de todos.
Conhecimento e aprendizagem contínua — Incentivar a formação, a atualização de conhecimentos técnicos e científicos e a partilha de experiências entre criadores, valorizando a aprendizagem intergeracional.
Qualidade e excelência — Incentivar a melhoria contínua das práticas de criação, a valorização do mérito dos associados e a qualidade das atividades e eventos promovidos pela Associação.
Transparência e integridade — Assegurar uma gestão associativa responsável, participativa e transparente, pautada pela honestidade, pelo rigor e pelo respeito pelos compromissos assumidos.
Cooperação e abertura à comunidade — Fortalecer as relações com associações congéneres, federações, autarquias, instituições educativas e outros parceiros, promovendo a inclusão e o envolvimento da comunidade.
Inovação e sustentabilidade — Modernizar os processos organizacionais, utilizar responsavelmente os recursos e desenvolver estratégias que garantam a continuidade e o crescimento sustentável da Associação.
Identidade e valorização do território — Honrar a história da Associação e as suas raízes montemorenses, contribuindo para a valorização do património associativo e para a projeção de Montemor-o-Novo e do Alentejo.

              </p>
            </div>

          </div>
        </section>

        {/* 3. Órgãos Sociais */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Órgãos Sociais
            </h2>

            <p className="mt-3 text-lg text-muted-foreground">
              Conheça os membros responsáveis pelos diferentes órgãos
              da Associação Ornitológica Montemorense.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

            {/* Direção */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Direção
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Liberata Borralho</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Nelson Coelho</strong>
                  <span className="block text-sm">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Joaquim Reis</strong>
                  <span className="block text-sm">Tesoureiro</span>
                </li>
                <li>
                  <strong className="text-foreground">Manuel Pereira</strong>
                  <span className="block text-sm">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Daniel Teixeira</strong>
                  <span className="block text-sm">1.º Suplente</span>
                </li>
                <li>
                  <strong className="text-foreground">Ricardo Gonçalves</strong>
                  <span className="block text-sm">2.º Suplente</span>
                </li>
              </ul>
            </div>

            {/* Assembleia Geral */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Assembleia Geral
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">Ricardo Pinto</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Pedro Pereira</strong>
                  <span className="block text-sm">Vice-presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">Andreia Fernandes</strong>
                  <span className="block text-sm">Secretária</span>
                </li>
              </ul>
            </div>

            {/* Conselho Fiscal */}
            <div className="p-7 bg-muted rounded-2xl border border-border">
              <h3 className="font-bold text-2xl mb-5 border-b border-primary/20 pb-3">
                Conselho Fiscal
              </h3>

              <ul className="space-y-4 text-base md:text-lg text-muted-foreground">
                <li>
                  <strong className="text-foreground">João Serrano</strong>
                  <span className="block text-sm">Presidente</span>
                </li>
                <li>
                  <strong className="text-foreground">José Alvito</strong>
                  <span className="block text-sm">Relator</span>
                </li>
                <li>
                  <strong className="text-foreground">Fernando Branca</strong>
                  <span className="block text-sm">Secretário</span>
                </li>
                <li>
                  <strong className="text-foreground">Luis Lérias</strong>
                  <span className="block text-sm">Suplente</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
