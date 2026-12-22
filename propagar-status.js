(function executeRule(current) {
  var gr = new GlideRecord('u_responsavel_tecnico');
  gr.addQuery('u_filial', current.getUniqueValue());
  gr.query();
  while (gr.next()) { gr.setValue('u_status', 'encerrado'); gr.update(); }
})(current);
