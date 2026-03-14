import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SignUpPage extends BasePage{
    readonly inputFirstName: Locator;
    readonly inputLastName: Locator;
    readonly inputEmail: Locator;
    readonly countrySelect: Locator;
    readonly country: Locator;
    readonly buttonSubmit: Locator;

    constructor(page: Page){
        super(page);
        this.inputFirstName = page.getByRole("textbox", {name: "Nombre *"});
        this.inputLastName = page.getByRole("textbox", {name: "Apellido *"});
        this.inputEmail = page.getByRole("textbox", {name: "Correo electrónico *"});
        this.countrySelect = page.getByRole('combobox', { name: 'Ubicación *' })
        this.country = page.getByRole("option", {name: "Colombia"});
        this.buttonSubmit = page.getByRole('button', { name: 'Ingresar' });
    }

    async open(){
        await super.open("/auth/autoregister/controlled/63bed1d4-2e0f-4899-a424-0015ab7dad04");
    }

    async SignUpUser(firstName: string, lastName: string,  email: string){
        await this.inputFirstName.fill(firstName);
        await this.inputLastName.fill(lastName);
        await this.inputEmail.fill(email);
        await this.countrySelect.click();
        await this.country.click();
        await this.buttonSubmit.click();
    }

}