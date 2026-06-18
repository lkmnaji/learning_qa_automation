pm.test("valid status code 200", function () {
    pm.response.to.have.status(200);
});
const response = pm.response.json();
pm.test("cek response body not empty", function () {
    pm.expect(response).to.not.be.empty;
});
pm.test("this field must be have value", function () {
    pm.expect(response).to.have.property("reference_id");
    pm.expect(response).to.have.property("bank_account_number");

});
pm.test("valid reference_id", function () {
    pm.expect(response.reference_id).to.eql("testing123-45610");
});
pm.test("valid bank_account_number", function () {
    pm.expect(response.bank_account_number).to.eql("82931001");
});