const response = pm.response.json();
pm.test("code status valid 200", function () {
    pm.response.to.have.status(200);
});
pm.test("status must has value COMPLETED", function () {
    pm.expect(response.status).to.eql("COMPLETED");
});
pm.test("data founded", function () {
    pm.expect(response.result.is_found).to.be.true;
});