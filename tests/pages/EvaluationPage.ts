import { faker } from "@faker-js/faker";
import { expect, Locator, Page } from "@playwright/test";
import { waitForDebugger } from "node:inspector";


export class EvaluationPage {
  readonly optionsRadio: Locator;
  readonly optionsRadio1: Locator;
  readonly nextButton: Locator;
  readonly closeSurvey: Locator;
  readonly finishButton: Locator;
  readonly finishMessage: Locator;

     
    constructor(page: Page) {
            this.optionsRadio = page.getByRole('radio');
            this.optionsRadio1 = page.getByRole('radio');
            this.nextButton = page.getByRole('button').nth(2);
            this.closeSurvey = page.locator('iframe[title="Candidate NPS"]').contentFrame().getByRole('button').filter({ hasText: /^$/ });
            this.finishButton = page.getByRole('button', { name: 'Finalizar' });
            this.finishMessage = page.getByText('¡Todas las evaluaciones completadas!');        
        }

    async CompleteTest() {
            for (let i = 0; i <= 10; i++) {
                await this.optionsRadio.nth(faker.number.int({ min: 0, max: 2 })).click();
                await this.nextButton.click();
                await new Promise(resolve => setTimeout(resolve, 2000));
            }  
            await this.closeSurvey.waitFor({ state: 'visible' });
            await this.closeSurvey.click();
            expect(this.finishMessage).toHaveText("¡Todas las evaluaciones completadas!");
            await this.finishButton.waitFor({ state: 'visible' });
            await this.finishButton.click();
        }
    }
