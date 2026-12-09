import LegalLayout, { type SecaoLegal } from '../../components/LegalLayout';

const SECOES: SecaoLegal[] = [
  { id: 'aceitacao', titulo: 'Aceitação', conteudo: (<p>Ao criar uma conta ou usar o AgroGestor, você concorda com estes termos e com a Política de Privacidade.</p>) },
  { id: 'servico', titulo: 'Serviço', conteudo: (<p>O AgroGestor oferece recursos para gestão de rebanho leiteiro, produção, tarefas, saúde, reprodução, financeiro e relatórios, incluindo importação e exportação de dados.</p>) },
  { id: 'conta', titulo: 'Conta e uso', conteudo: (<p>Informe dados corretos, mantenha sua senha protegida e utilize a plataforma respeitando a lei e os direitos de terceiros. Você é responsável pelos dados inseridos e pelas decisões de manejo tomadas com apoio da ferramenta.</p>) },
  { id: 'exclusao', titulo: 'Exclusão de conta', conteudo: (<p>Você pode excluir sua conta nas configurações, confirmando sua senha. A operação remove a conta e os registros vinculados do banco de dados da aplicação. Exporte as informações desejadas antes de confirmar.</p>) },
  { id: 'alteracoes', titulo: 'Alterações', conteudo: (<p>Os termos podem ser atualizados para refletir mudanças no serviço ou nas normas aplicáveis. A data de revisão identifica a versão apresentada.</p>) },
  { id: 'contato', titulo: 'Contato', conteudo: (<p>Para dúvidas ou solicitações, escreva para <a href="mailto:alvarovelameprofissional@gmail.com">alvarovelameprofissional@gmail.com</a>.</p>) },
];

export default function Termos() {
  return <LegalLayout tipo="termos" titulo="Termos de Uso" subtitulo="Informações sobre o AgroGestor." atualizadoEm="9 de dezembro de 2026" versao="3.0" secoes={SECOES} voltarPara={{ rota: '/signup', texto: 'Voltar ao cadastro' }} />;
}
