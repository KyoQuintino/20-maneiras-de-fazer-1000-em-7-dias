import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  FileCheck2,
  Instagram,
  Lightbulb,
  LockKeyhole,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  WalletCards,
  X,
} from "lucide-react";

const checkoutHref = "#checkout";

const incomeIdeas = [
  { number: "01", name: "Água mineral", category: "Venda rápida", tone: "warm" },
  { number: "02", name: "Sanduíche natural", category: "Alimentação", tone: "cream" },
  { number: "03", name: "Comida caseira", category: "Alimentação", tone: "warm" },
  { number: "04", name: "Bolos e doces de pote", category: "Alimentação", tone: "cream" },
  { number: "05", name: "Brechó / bazar", category: "Revenda", tone: "dark" },
  { number: "06", name: "Barca de churrasco", category: "Alimentação", tone: "warm" },
  { number: "07", name: "Comida congelada", category: "Alimentação", tone: "cream" },
  { number: "08", name: "Velas artesanais", category: "Produtos", tone: "dark" },
  { number: "09", name: "Assessoria em grupos", category: "Serviços digitais", tone: "cream" },
  { number: "10", name: "Loja virtual", category: "Digital", tone: "warm" },
  { number: "11", name: "Aluguel de máquinas", category: "Ativos", tone: "dark" },
  { number: "12", name: "Afiliados e indicações", category: "Digital", tone: "cream" },
  { number: "13", name: "Aluguel de carro", category: "Ativos", tone: "warm" },
  { number: "14", name: "Consultor de benefícios", category: "Serviços", tone: "dark" },
  { number: "15", name: "Aplicativos de serviço", category: "Serviços", tone: "cream" },
  { number: "16", name: "Passeador de pets", category: "Serviços", tone: "warm" },
  { number: "17", name: "Roupas", category: "Revenda", tone: "dark" },
  { number: "18", name: "Avaliador de carros", category: "Serviços", tone: "cream" },
  { number: "19", name: "Artista de rua", category: "Criatividade", tone: "warm" },
  { number: "20", name: "Aluguel de quarto", category: "Ativos", tone: "dark" },
];

const benefits = [
  {
    icon: Lightbulb,
    eyebrow: "CLAREZA",
    title: "Pare de depender de uma única ideia",
    copy: "Tenha um repertório de caminhos possíveis e compare o que faz sentido para a sua realidade hoje.",
  },
  {
    icon: WalletCards,
    eyebrow: "PRATICIDADE",
    title: "Comece com o que você já tem",
    copy: "O conteúdo parte de recursos, habilidades e canais que podem estar mais perto do que você imagina.",
  },
  {
    icon: Target,
    eyebrow: "DIREÇÃO",
    title: "Transforme inspiração em próximo passo",
    copy: "Cada ideia vem acompanhada de formas de divulgação e pontos de atenção para sair do papel.",
  },
  {
    icon: Rocket,
    eyebrow: "MOVIMENTO",
    title: "Teste antes de complicar",
    copy: "Escolha um caminho, faça uma primeira oferta e aprenda com o retorno real do mercado.",
  },
];

const faqs = [
  {
    question: "Preciso investir muito para começar?",
    answer:
      "Não necessariamente. As 20 ideias têm perfis diferentes de investimento, estrutura e habilidade. A proposta é ajudar você a identificar opções compatíveis com os recursos que já possui e a validar a procura antes de ampliar o gasto.",
  },
  {
    question: "O e-book garante que vou fazer R$ 1.000 em 7 dias?",
    answer:
      "Não. O título resume um objetivo de referência, não uma promessa de resultado. O valor alcançado depende de execução, oferta, demanda local, divulgação, tempo disponível e vários outros fatores. O e-book entrega ideias e direção prática para você começar com mais clareza.",
  },
  {
    question: "As ideias servem para quem nunca empreendeu?",
    answer:
      "Sim. O material foi pensado para iniciantes e para quem busca uma renda complementar, apresentando possibilidades presenciais, digitais, de revenda, serviços e aproveitamento de ativos.",
  },
  {
    question: "Vou receber um curso ou apenas um PDF?",
    answer:
      "A oferta principal é o e-book digital em PDF. Os bônus descritos na página serão confirmados e preenchidos na versão final da oferta antes do checkout.",
  },
  {
    question: "Como vou receber o acesso?",
    answer:
      "O fluxo de entrega será definido junto com o checkout. Por enquanto, o botão usa um placeholder para que o link real seja inserido assim que você enviar os dados finais.",
  },
];

function scrollToId(id: string) {
  const element = document.getElementById(id);
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY - 24;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

function ButtonLink({
  children,
  secondary = false,
  onClick,
}: {
  children: React.ReactNode;
  secondary?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      className={`button-link ${secondary ? "button-link--secondary" : ""}`}
      href={checkoutHref}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
        scrollToId("checkout");
      }}
    >
      {children}
      <ArrowRight size={17} strokeWidth={1.8} />
    </a>
  );
}

function SectionKicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className={`section-kicker ${light ? "section-kicker--light" : ""}`}>
      <span className="section-kicker__line" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Voltar ao início">
          <span className="brand-mark__symbol">20</span>
          <span className="brand-mark__name">MANEIRAS<span>DE FAZER</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <span className="menu-toggle__bars"><i /><i /></span>}
        </button>
        <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label="Navegação principal">
          <a href="#conteudo" onClick={() => setMenuOpen(false)}>O que você encontra</a>
          <a href="#oferta" onClick={() => setMenuOpen(false)}>Oferta</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>Dúvidas</a>
          <ButtonLink onClick={() => setMenuOpen(false)}>Quero conhecer</ButtonLink>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-orb hero-orb--one" />
          <div className="hero-orb hero-orb--two" />
          <div className="hero-noise" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow eyebrow--gold"><Sparkles size={14} /> GUIA PRÁTICO DE RENDA EXTRA</div>
              <h1>Uma boa ideia pode mudar o rumo da sua semana.</h1>
              <p className="hero-lead">
                Descubra <strong>20 maneiras de gerar renda extra</strong> e escolha um caminho que combine com a sua realidade, seus recursos e o seu momento.
              </p>
              <div className="hero-actions">
                <ButtonLink>Quero ver as 20 ideias</ButtonLink>
                <button className="text-action" type="button" onClick={() => scrollToId("conteudo")}>
                  Ver o conteúdo <ArrowDown size={16} />
                </button>
              </div>
              <div className="hero-proof">
                <div className="hero-proof__avatars" aria-hidden="true"><span>R</span><span>M</span><span>A</span></div>
                <div><strong>Ideias simples. Decisões mais claras.</strong><span>Um ponto de partida para quem quer sair da inércia.</span></div>
              </div>
            </div>
            <div className="hero-visual" aria-label="Capa do e-book">
              <div className="hero-visual__halo" />
              <div className="book-shadow" />
              <div className="book-frame">
                <img src="/ebook-cover.png" alt="Capa do e-book 20 Maneiras de Fazer R$ 1.000,00 em 7 Dias" />
                <div className="book-fallback">
                  <span>GUIA PRÁTICO</span>
                  <strong>20 MANEIRAS<br />DE FAZER<br /><em>R$ 1.000,00</em><br />EM 7 DIAS</strong>
                  <small>Ideias para gerar renda extra</small>
                </div>
              </div>
              <div className="floating-note floating-note--top"><BookOpen size={16} /><span>20 ideias<br /><b>em um só lugar</b></span></div>
              <div className="floating-note floating-note--bottom"><CircleDollarSign size={17} /><span>Comece com<br /><b>o que você tem</b></span></div>
            </div>
          </div>
          <div className="hero-bottom container">
            <div><span className="hero-bottom__number">01</span><span>Ideias reais para testar</span></div>
            <div><span className="hero-bottom__number">02</span><span>Possibilidades presenciais e digitais</span></div>
            <div><span className="hero-bottom__number">03</span><span>Direção para o próximo passo</span></div>
          </div>
        </section>

        <section className="intro-section section-light">
          <div className="container intro-grid">
            <div className="intro-statement">
              <SectionKicker>PARA QUEM QUER COMEÇAR</SectionKicker>
              <h2>Renda extra não começa com perfeição. Começa com <em>clareza.</em></h2>
            </div>
            <div className="intro-copy">
              <p>Você não precisa ter uma empresa pronta, milhares de seguidores ou uma ideia revolucionária para dar o primeiro passo.</p>
              <p>Precisa encontrar uma oportunidade possível, entender para quem ela resolve um problema e colocar uma primeira oferta na rua.</p>
              <div className="editorial-quote"><span>“</span><p>O melhor caminho é o que você consegue testar antes de desistir.</p></div>
            </div>
          </div>
        </section>

        <section className="benefits-section section-ink" id="beneficios">
          <div className="container">
            <div className="section-heading section-heading--split section-heading--light">
              <div><SectionKicker light>O QUE MUDA NA PRÁTICA</SectionKicker><h2>Menos dúvida.<br /><em>Mais movimento.</em></h2></div>
              <p>O e-book organiza possibilidades para você comparar, escolher e agir — sem transformar o início em um projeto impossível.</p>
            </div>
            <div className="benefits-grid">
              {benefits.map(({ icon: Icon, eyebrow, title, copy }, index) => (
                <article className="benefit-card" key={title}>
                  <div className="benefit-card__top"><span>0{index + 1}</span><Icon size={23} strokeWidth={1.5} /></div>
                  <div><span className="card-eyebrow">{eyebrow}</span><h3>{title}</h3><p>{copy}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-paper" id="conteudo">
          <div className="container">
            <div className="section-heading section-heading--center">
              <SectionKicker>O MAPA DE OPORTUNIDADES</SectionKicker>
              <h2>20 caminhos para<br /><em>começar a testar</em></h2>
              <p>Do que pode nascer na sua cozinha ao que pode começar no seu celular: um repertório amplo para você encontrar uma porta de entrada.</p>
            </div>
            <div className="idea-grid">
              {incomeIdeas.map((idea) => (
                <article className={`idea-card idea-card--${idea.tone}`} key={idea.number}>
                  <span className="idea-card__number">{idea.number}</span>
                  <div><span className="idea-card__category">{idea.category}</span><h3>{idea.name}</h3></div>
                  <ArrowUpRight size={17} className="idea-card__arrow" />
                </article>
              ))}
            </div>
            <div className="content-footer"><span>20 possibilidades</span><span className="content-footer__line" /><span>1 próximo passo para escolher</span></div>
          </div>
        </section>

        <section className="mechanism-section section-light">
          <div className="container mechanism-grid">
            <div className="mechanism-copy"><SectionKicker>O MÉTODO EM 4 MOVIMENTOS</SectionKicker><h2>Escolha com os pés no chão. <em>Comece em movimento.</em></h2><p>Em vez de acumular informação, use o conteúdo para transformar uma possibilidade em um teste simples e mensurável.</p><ButtonLink secondary>Quero começar pelo guia</ButtonLink></div>
            <div className="mechanism-steps">
              {[
                ["01", "Escolha", "Olhe para os recursos, habilidades e contatos que já fazem parte da sua vida."],
                ["02", "Teste", "Faça uma primeira oferta pequena para entender se existe procura de verdade."],
                ["03", "Divulgue", "Use conversa, indicação, redes sociais e canais locais para chegar às primeiras pessoas."],
                ["04", "Venda", "Observe o retorno, ajuste sua oferta e repita o que funcionou."],
              ].map(([number, title, copy]) => <div className="mechanism-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="author-section section-ink">
          <div className="container author-grid">
            <div className="author-portrait"><div className="author-portrait__inner"><Users size={32} strokeWidth={1.2} /><span>FOTO DO AUTOR</span><small>Substituir quando disponível</small></div></div>
            <div className="author-copy"><SectionKicker light>SOBRE O AUTOR</SectionKicker><h2>Uma ideia boa fica ainda melhor quando pode ser <em>colocada em prática.</em></h2><p>Esta área está preparada para receber o nome, a foto e a biografia real do autor do e-book.</p><div className="placeholder-callout"><FileCheck2 size={18} /><span>Placeholder editorial: inserir apresentação, experiência e contexto real do autor antes da publicação.</span></div></div>
          </div>
        </section>

        <section className="social-proof-section section-paper">
          <div className="container"><div className="section-heading section-heading--split"><div><SectionKicker>PROVA SOCIAL</SectionKicker><h2>Histórias reais<br /><em>quando existirem.</em></h2></div><p>Depoimentos ajudam a reduzir dúvidas — por isso, esta seção fica pronta para receber relatos verdadeiros de leitores, sem frases inventadas.</p></div>
            <div className="testimonial-grid">
              {["Seu primeiro depoimento real entra aqui.", "Adicione uma transformação específica e verificável.", "Uma frase curta pode dizer muito — se for verdadeira."].map((text, index) => <article className="testimonial-card" key={text}><MessageCircle size={22} strokeWidth={1.4} /><p>“{text}”</p><div><span className="testimonial-avatar">0{index + 1}</span><span>Nome do leitor<br /><small>Inserir após autorização</small></span></div></article>)}
            </div>
          </div>
        </section>

        <section className="offer-section section-ink" id="oferta">
          <div className="container offer-grid">
            <div className="offer-copy"><SectionKicker light>A OFERTA</SectionKicker><h2>Um ponto de partida<br />para fazer <em>acontecer.</em></h2><p>Você recebe um guia direto para escolher uma ideia de renda extra e começar a colocar sua primeira possibilidade em teste.</p><div className="offer-includes"><div><Check size={16} /> E-book digital em PDF</div><div><Check size={16} /> 20 ideias organizadas por oportunidade</div><div><Check size={16} /> Orientações iniciais de divulgação</div><div><Check size={16} /> Acesso imediato após a confirmação</div></div></div>
            <div className="offer-card" id="checkout"><div className="offer-card__label">CONDIÇÃO ESPECIAL DE LANÇAMENTO</div><h3>20 Maneiras de Fazer<br /><span>R$ 1.000,00 em 7 Dias</span></h3><div className="offer-price"><small>por apenas</small><strong>R$ XX,XX</strong><span>Preço a confirmar</span></div><div className="bonus-list"><div className="bonus-list__title">BÔNUS SUGERIDOS</div><div><BadgeCheck size={16} /> Checklist para validar sua ideia</div><div><BadgeCheck size={16} /> Planilha simples de custos e preço</div><div><BadgeCheck size={16} /> Roteiro de divulgação no WhatsApp</div></div><a className="offer-button" href="#checkout" onClick={(event) => event.preventDefault()}>Link de checkout em breve <ArrowRight size={18} /></a><div className="offer-safe"><LockKeyhole size={15} /> Compra segura via checkout</div></div>
          </div>
        </section>

        <section className="guarantee-section section-light">
          <div className="container guarantee-inner"><div className="guarantee-icon"><ShieldCheck size={34} strokeWidth={1.2} /></div><div><SectionKicker>COMPRA SEM PRESSA</SectionKicker><h2>Garantia de satisfação</h2><p>O prazo e as condições oficiais da garantia serão inseridos aqui assim que a política final da oferta for definida.</p></div><div className="guarantee-placeholder">PRAZO A DEFINIR</div></div>
        </section>

        <section className="faq-section section-paper" id="faq"><div className="container faq-grid"><div className="faq-heading"><SectionKicker>ANTES DE DECIDIR</SectionKicker><h2>Suas dúvidas<br /><em>fazem sentido.</em></h2><p>Transparência também é parte da oferta. Se a sua pergunta não estiver aqui, ela merece entrar antes do lançamento.</p><a href="mailto:seuemail@exemplo.com" className="faq-contact">Falar com a equipe <ArrowRight size={16} /></a></div><div className="faq-list">{faqs.map((faq, index) => { const isOpen = openFaq === index; return <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={faq.question}><button type="button" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}><span>{faq.question}</span><ChevronDown size={18} /></button>{isOpen && <div className="faq-answer"><p>{faq.answer}</p></div>}</div>; })}</div></div></section>

        <section className="final-cta-section"><div className="final-cta-glow" /><div className="container final-cta-inner"><SectionKicker light>SEU PRÓXIMO PASSO</SectionKicker><h2>Você não precisa de<br /><em>mais uma ideia.</em><br />Precisa testar uma.</h2><p>Comece conhecendo caminhos possíveis para transformar intenção em movimento.</p><ButtonLink>Quero acessar o e-book</ButtonLink><span className="final-cta-note"><Clock3 size={14} /> Leitura prática · acesso digital</span></div></section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><div className="brand-mark brand-mark--footer"><span className="brand-mark__symbol">20</span><span className="brand-mark__name">MANEIRAS<span>DE FAZER</span></span></div><p>Guia prático para quem quer começar a gerar renda extra com mais clareza.</p><div className="footer-links"><a href="#faq">Dúvidas</a><a href="#oferta">Oferta</a><a href="mailto:seuemail@exemplo.com">Contato</a></div></div><div className="container footer-bottom"><span>© 2026 · Página de pré-lançamento</span><span>Preço e checkout serão atualizados antes da publicação.</span></div></footer>
    </div>
  );
}

function ArrowUpRight({ size, className }: { size: number; className?: string }) {
  return <ArrowRight size={size} className={`${className ?? ""} idea-card__arrow-right`} />;
}
