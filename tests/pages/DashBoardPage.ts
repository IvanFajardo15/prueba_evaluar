import { Page, Locator, expect } from '@playwright/test';

export class DashBoardPage {
  evaluarLogo: Locator;
  evaluacionesTitle: Locator;
  userNameText: Locator;
  evaluacionButton: Locator;
  modalIniciarTestButton: Locator;
  modalEstasListoButton: Locator;

  constructor(page: Page) {
    this.evaluarLogo = page.getByAltText('evaluarLogo');
    this.evaluacionesTitle = page.locator('span:has-text("Evaluaciones"):visible');
    this.userNameText = page.locator(".text-ellipsis");
    this.evaluacionButton = page.getByRole('button', { name: 'Ir a la evaluación', exact: true });
    this.modalIniciarTestButton = page.getByRole('dialog', { name: 'Teletrabajo' }).getByRole('button', { name: 'Iniciar' });
    this.modalEstasListoButton = page.getByRole('dialog', { name: '¿Está listo para iniciar la evaluación?' }).getByRole('button', { name: 'Iniciar' });
  }

   async CheckDashboard(email: string){
        await this.evaluacionesTitle.waitFor({ state: 'visible' });
        await expect(this.evaluarLogo).toBeVisible();
        await expect(this.userNameText).toHaveText(email);
    }

    async GoToEvaluacion(){
        await this.evaluacionButton.click();
        await this.evaluacionButton.waitFor({ state: 'visible' });
        await this.evaluacionButton.click();
        await this.modalIniciarTestButton.waitFor({ state: 'visible' });
        await this.modalIniciarTestButton.click();
        await this.modalEstasListoButton.waitFor({ state: 'visible' });
        await this.modalEstasListoButton.click(); 

    }
}