
const request = require("supertest");

const api = request("http://localhost:5000");

describe("Internship Board API Tests", () => {

    test("Should fetch all internships", async () => {
        const response = await api.get("/api/internships");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    test("Should reject invalid application", async () => {
        const response = await api
            .post("/api/applications")
            .send({
                name: "A",
                email: "wrong-email",
                phone: "123",
                internshipId: 1,
                resumeUrl: "invalid"
            });

        expect(response.status).toBe(400);
        expect(response.body.message)
            .toBe("Invalid application details.");
    });

    test("Should accept valid application", async () => {
        const response = await api
            .post("/api/applications")
            .send({
                name: "Test Student",
                email: "teststudent@example.com",
                phone: "9876543210",
                internshipId: 1,
                resumeUrl: "https://example.com/resume.pdf"
            });

        expect(response.status).toBe(201);
        expect(response.body.message)
            .toBe("Application submitted successfully!");
    });

});
