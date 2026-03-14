import {test, expect} from "@playwright/test";
import {SignUpPage} from "../pages/SignUpPage";
import {DashBoardPage} from "../pages/DashBoardPage";
import {EvaluationPage} from "../pages/EvaluationPage";
import {da, faker} from "@faker-js/faker";


test.describe("Suite prueba técnica sección registro de usuario", () =>{
    let signup: SignUpPage;
    let dashboard: DashBoardPage;
    let evaluationPage: EvaluationPage;

    test.beforeEach(async ({ page }) =>{
        signup = new SignUpPage(page);
        dashboard = new DashBoardPage(page);
        evaluationPage = new EvaluationPage(page);
        signup.open();
    });

    test("TC001 Registro de usuario nuevo", async()=>{
        const email = faker.internet.email().toLowerCase();
        await signup.SignUpUser(faker.person.firstName(), faker.person.lastName(), email);
        await dashboard.CheckDashboard(email);
    });

    test("TC002 Registro de usuario y respuesta de prueba teletrabajo", async()=>{
        test.setTimeout(80000);
        const email = faker.internet.email().toLowerCase();
        await signup.SignUpUser(faker.person.firstName(), faker.person.lastName(), email);
        await dashboard.GoToEvaluacion();
        await evaluationPage.CompleteTest();
    });
});