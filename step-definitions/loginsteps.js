const { Given, When, Then } = require('@cucumber/cucumber');

 Given('user launches application', async function () {

     console.log("Application launched");

 });

 When('user enters username and password', async function () {

     console.log("Entered credentials");

 });

 Then('homepage should display', async function () {

     console.log("Homepage displayed");

 });