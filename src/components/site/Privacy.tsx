import { CONTACT_EMAIL } from "@/data/contact";

const Privacy = () => (
  <section id="privacidade" aria-labelledby="privacidade-titulo" className="scroll-mt-20 border-t border-border bg-paper py-16 md:py-20">
    <div className="container">
      <p className="label-caps text-plum">Privacidade</p>
      <h1 id="privacidade-titulo" className="mt-4 text-3xl font-extrabold md:text-4xl">Política de privacidade</h1>
      <p className="mt-4 max-w-3xl text-muted-foreground">Esta política explica como o Projeto Prisma trata informações de contato e dados de navegação neste site. Atualizada em 27 de novembro de 2026.</p>
      <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold">Contato e informações enviadas</h3>
            <p className="mt-3">O formulário reúne nome, cargo, escola, cidade/estado, número aproximado de alunos, interesses e mensagem. Os campos ficam apenas na memória da página enquanto você preenche: não são salvos em um cadastro nem enviados automaticamente pelo site.</p>
            <p className="mt-3">Ao selecionar “Enviar”, seu aplicativo de e-mail abre com a mensagem preenchida. O envio só acontece quando você o confirma nesse aplicativo. Seu provedor de e-mail e o Gmail, serviço usado pelo Projeto Prisma, processam a mensagem e o endereço do remetente conforme suas próprias políticas.</p>
            <p className="mt-3">Usamos as informações recebidas para responder, conversar sobre as atividades e preparar propostas solicitadas. As mensagens são mantidas pelo tempo necessário a esse atendimento e ao cumprimento de obrigações aplicáveis. Evite enviar dados pessoais de alunos ou informações sensíveis.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Links e serviços externos</h3>
            <p className="mt-3">Os links para WhatsApp e Instagram levam a serviços da Meta. Ao abri-los, esses serviços podem receber dados de conexão, conta e interação; no WhatsApp, a mensagem sugerida segue no link. Os links de imprensa e vídeos levam aos respectivos sites, incluindo YouTube e Globoplay, sem incorporar seus players nesta página. Cada serviço aplica sua própria política de privacidade.</p>
            <p className="mt-3">As fontes são carregadas pelo Google Fonts e as fotos por serviços de hospedagem de arquivos. Para entregar esses recursos, os provedores recebem dados técnicos da conexão, como endereço IP e informações do navegador.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Seus dados e suas solicitações</h3>
            <p className="mt-3">Você pode pedir informações sobre o uso dos seus dados de contato, correção ou exclusão, observadas as obrigações de conservação aplicáveis. Para falar com o Projeto Prisma sobre privacidade, <a href={`mailto:${CONTACT_EMAIL}?subject=Privacidade%20-%20Projeto%20Prisma`} className="text-primary underline underline-offset-4">envie um e-mail</a>.</p>
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold">Estatísticas de visita</h3>
            <p className="mt-3">Usamos a análise de visitas da Lovable para entender o uso e o funcionamento do site publicado. Ela não usa cookies, não armazena nada no dispositivo do visitante, não mantém endereços IP e não identifica visitantes.</p>
            <p className="mt-3">Registra as páginas visitadas, de onde os visitantes vieram, país, navegador, sistema operacional, tipo de dispositivo, tempo de permanência, velocidade de carregamento, erros e cliques em botões e links. Os dados detalhados são mantidos por 90 dias e os resumos diários por um ano.</p>
            <p className="mt-3">Registramos cliques e outras ações de todos os visitantes, exceto quando o navegador envia um sinal de Global Privacy Control (GPC).</p>
            <p className="mt-3">Contamos estatísticas básicas de visita de todos os visitantes: páginas visitadas, tempo na página, velocidade de carregamento e erros. Isso não usa cookies e não identifica você.</p>
            <p className="mt-3">A Lovable coleta esses dados para nós. A <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">política de privacidade da Lovable</a> explica como ela os trata.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Cookie necessário de hospedagem</h3>
            <p className="mt-3">Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que cada página carregada venha da mesma versão do site. Não contém informações sobre você e expira em até 7 dias.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Atualizações desta política</h3>
            <p className="mt-3">Esta política pode ser atualizada quando os serviços ou o tratamento de informações mudarem. A data de atualização será indicada nesta seção.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Privacy;