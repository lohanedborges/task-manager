describe('Task Manager - Teste E2E Estável', () => {
  const baseUrl = 'http://localhost:3000';

  it('Fluxo completo de CRUD e validação de duplicidade', () => {
    cy.visit(baseUrl + '/index.html');
    const taskName = 'Tarefa Cypress ' + Date.now();

    // Adicionar nova tarefa
    cy.get('#taskInput').type(taskName);
    cy.get('#addTaskBtn').click();
    cy.wait(500);
    cy.contains(taskName, { timeout: 3000 }).should('exist');

    // Tentar adicionar duplicata
    cy.get('#taskInput').type(taskName);
    cy.get('#addTaskBtn').click();
    cy.wait(500);
    cy.contains('Já existe uma tarefa', { timeout: 3000 }).should('exist');

    // Editar tarefa (simula prompt manualmente)
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Tarefa Atualizada');
    });
    cy.get('li').contains(taskName).parent().find('button').contains('Editar').click();
    cy.wait(500);
    cy.contains('Tarefa Atualizada', { timeout: 3000 }).should('exist');

    // Excluir tarefa (simula confirmação)
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(true);
    });
    cy.get('li').contains('Tarefa Atualizada').parent().find('button').contains('Excluir').click();
    cy.wait(500);
    cy.contains('Tarefa Atualizada').should('not.exist');

    // Validar log de ações
    cy.get('.log-list li').should('have.length.greaterThan', 0);
    cy.get('.log-list').contains('Tarefa adicionada');
  });
});
