sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], (Controller, JSONModel,MessageToast) => {
  "use strict";

  return Controller.extend("com.sas.project1.controller.View1", {
    onInit() {
      var empObj = {
        selectedIndex:null,
        empData: [
          {
            EmpNo: 0,
            EmpName: "Ravi",
            EmpLoc: "BLR",
            EmpDesi: "ASE",
            Tech: "Angular",
            Tele: 640250,
            Email: "ravi@mail.com"
          },
          {
            EmpNo: 1,
            EmpName: "Sri",
            EmpLoc: "HYD",
            EmpDesi: "SE",
            Tech: "AWS",
            Tele: 640250,
            Email: "sri@mail.com"
          },
          {
            EmpNo: 2,
            EmpName: "om",
            EmpLoc: "VJA",
            EmpDesi: "SE",
            Tech: "SFDC",
            Tele: 640250,
            Email: "om@mail.com"
          }
        ]
      };
      var jModel = new JSONModel(empObj);
       this.getView().setModel(jModel,"empModel");
    },
    onSubmit() {
      var f1 = this.byId("ValueA").getValue();
      var f2=this.byId("ValueB").getValue();
      // MessageToast.show(fname);
      // console.log(f1);
      // if(typeof f1=="number"){
      if(/\d/.test(f1)){
      MessageToast.show("contains numeric");      
        //f1.setValueState(sap.ui.core.ValueState.Error);
        this.byId("ValueA").setValueState("Error");
      }
    },
    onEmpChange() {
      var iIndex = Number(this.byId("selEmp").getSelectedKey()) ;
   var empData = this.getView().getModel("empModel").getProperty("/empData");

    // Get the selected employee object
    var selectedEmp = empData[iIndex];

    // Store the selected employee object in the model
    this.getView().getModel("empModel").setProperty("/selectedEmp", selectedEmp);  }
  });
});