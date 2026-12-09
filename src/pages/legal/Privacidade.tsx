import LegalLayout, { type SecaoLegal } from '../../components/LegalLayout';

const SECOES: SecaoLegal[] = [
  { id: 'dados', titulo: 'Dados tratados', conteudo: (<p>O cadastro utiliza nome, e-mail e senha protegida por hash. Você também pode registrar dados de animais, produção, tarefas, eventos e finanças. Informações técnicas podem constar em registros da infraestrutura.</p>) },
  { id: 'finalidades', titulo: 'Finalidades', conteudo: (<p>Os dados são utilizados para autenticar o acesso, operar a conta, armazenar os registros, gerar relatórios, enviar e-mails de confirmação e recuperação de senha e atender solicitações e obrigações legais aplicáveis.</p>) },
  { id: 'navegador', titulo: 'Armazenamento no navegador', conteudo: (<p>O navegador armazena o token de acesso, dados básicos da conta e preferências de interface em armazenamento local. Os registros de gestão são armazenados pela API.</p>) },
  { id: 'compartilhamento', titulo: 'Prestadores de serviço', conteudo: (<p>A operação pode envolver provedores de hospedagem, banco de dados e envio de e-mail, conforme a infraestrutura utilizada.</p>) },
  { id: 'direitos', titulo: 'Direitos e exclusão', conteudo: (<p>Você pode solicitar informações, correção ou eliminação de dados pessoais e exercer outros direitos previstos na LGPD pelo contato abaixo. A exclusão da conta está disponível nas configurações mediante confirmação da senha e remove a conta e seus registros vinculados do banco de dados da aplicação. Cópias de segurança e registros de infraestrutura seguem as políticas de retenção do ambiente em uso e eventuais obrigações legais.</p>) },
  { id: 'contato', titulo: 'Contato', conteudo: (<p>Para dúvidas ou solicitações, escreva para <a href="mailto:alvarovelameprofissional@gmail.com">alvarovelameprofissional@gmail.com</a>.</p>) },
];

export default function Privacidade() {
  return <LegalLayout tipo="privacidade" titulo="Política de Privacidade" subtitulo="Informações sobre o AgroGestor." atualizadoEm="9 de dezembro de 2026" versao="3.0" secoes={SECOES} voltarPara={{ rota: '/signup', texto: 'Voltar ao cadastro' }} />;
}
