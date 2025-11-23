import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { ReqresClient } from './reqresClient';

//declare const allure: any;

Given('I use the Reqres API', async function (this: CustomWorld) {
  // await allure.step('Initialize Reqres usage', async () => {
    // No-op: apiContext is created in hooks
  });

When('I request a list of users', async function (this: CustomWorld) {
  //await allure.step('GET /users', async () => {
    const client = new ReqresClient(this.apiContext);
    const start = Date.now();
    const response = await client.listUsers({ page: 1 });
    this.lastResponseTimeMs = Date.now() - start;
    this.lastResponse = response;
  });

Then('the request should be successful', async function (this: CustomWorld) {
  // await allure.step('Validate successful response', async () => {
    expect(this.lastResponse).toBeDefined();
    const status = this.lastResponse.status();
    expect(status).toBeGreaterThanOrEqual(200);
    expect(status).toBeLessThan(300);
  });

Then('I print users with odd IDs to the report', async function (this: CustomWorld) {
   // await allure.step('Print users with odd IDs', async () => {
    const body = await this.lastResponse.json();
    const users = body.data as Array<{ id: number; email: string; first_name: string; last_name: string }>;
    const oddUsers = users.filter((u) => u.id % 2 === 1);

    for (const u of oddUsers) {
      const text = `ID: ${u.id}, Name: ${u.first_name} ${u.last_name}, Email: ${u.email}`;
      if (this.attach) { 
        this.attach(text, 'text/plain');
      }
     /* if (typeof allure !== 'undefined' && allure?.addAttachment) {
        allure.addAttachment(`User ${u.id}`, text, 'text/plain');
      } */
      console.log(text);
    }
  });

When(
  'I create a new user with name {string} and job {string}',
  async function (this: CustomWorld, name: string, job: string) {
    // await allure.step('POST /users', async () => {
      const client = new ReqresClient(this.apiContext);
      const payload = { name, job };
      this.savedPayload = payload;
      const start = Date.now();
      const response = await client.createUser(payload);
      this.lastResponseTimeMs = Date.now() - start;
      this.lastResponse = response;
  }
);

Then('the creation should be successful', async function (this: CustomWorld) {
 // await allure.step('Validate creation success', async () => {
    const status = this.lastResponse.status();
    expect(status).toBe(201);
    const json = await this.lastResponse.json();
    expect(json.id).toBeDefined();
    expect(json.createdAt).toBeDefined();
  });

Then('the creation date should be today', async function (this: CustomWorld) {
  // await allure.step('Validate creation date is today', async () => {
    const json = await this.lastResponse.json();
    const createdAt = json.createdAt as string;

    const createdDate = new Date(createdAt);
    const today = new Date();

    const createdYMD = createdDate.toISOString().substring(0, 10);
    const todayYMD = today.toISOString().substring(0, 10);

    expect(createdYMD).toBe(todayYMD);
  });

When(
  'I update user with id {int} with name {string} and job {string}',
  async function (this: CustomWorld, id: number, name: string, job: string) {
    //await allure.step(`PUT /users/${id}`, async () => {
      const client = new ReqresClient(this.apiContext);
      const payload = { name, job };
      this.savedPayload = payload;
      const start = Date.now();
      const response = await client.updateUser(id, payload);
      this.lastResponseTimeMs = Date.now() - start;
      this.lastResponse = response;
  }
);

Then('the update should be successful', async function (this: CustomWorld) {
  //await allure.step('Validate update success', async () => {
    const status = this.lastResponse.status();
    expect(status).toBeGreaterThanOrEqual(200);
    expect(status).toBeLessThan(300);
  });

Then('the response body should match the request body where applicable', async function (this: CustomWorld) {
  // await allure.step('Validate response body against payload', async () => {
    const json = await this.lastResponse.json();
    const payload = this.savedPayload || {};
    if (payload.name !== undefined) {
      expect(json.name).toBe(payload.name);
    }
    if (payload.job !== undefined) {
      expect(json.job).toBe(payload.job);
    }
});

When(
  'I request a list of users with delay {string}',
  async function (this: CustomWorld, delay: string) {
    //await allure.step(`GET /users?delay=${delay}`, async () => {
      const client = new ReqresClient(this.apiContext);
      const delayNum = Number(delay);
      const start = Date.now();
      const response = await client.listUsers({ delay: delayNum });
      this.lastResponseTimeMs = Date.now() - start;
      this.lastResponse = response;
  }
);

Then('the response time should be less than or equal to 1000 ms', async function (this: CustomWorld) {
  //await allure.step('Validate response time <= 1000ms', async () => {
    expect(this.lastResponseTimeMs).toBeDefined();
    expect(this.lastResponseTimeMs as number).toBeLessThanOrEqual(1000);
});

When(
  'I try to login with email {string} and no password',
  async function (this: CustomWorld, email: string) {
    // await allure.step('POST /login without password', async () => {
      const client = new ReqresClient(this.apiContext);
      const response = await client.login({ email });
      this.lastResponse = response;
  }
);

Then('the login should fail', async function (this: CustomWorld) {
  //await allure.step('Validate login failure', async () => {
    const status = this.lastResponse.status();
    expect(status).toBeGreaterThanOrEqual(400);
    expect(status).toBeLessThan(500);
    const json = await this.lastResponse.json();
    expect(json.error).toBeDefined();
});
