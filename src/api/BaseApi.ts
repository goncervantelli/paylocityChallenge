
// src/api/BaseApi.ts
import { APIRequestContext, expect } from '@playwright/test';
import { attachment as allureAttachment, step as allureStep } from 'allure-js-commons';
import { ApiResponse } from './models/EmployeeResponse';
export abstract class BaseApi {
  protected abstract baseEndpoint: string;
  constructor(protected readonly api: APIRequestContext) { }

  protected async get<T>(url?: string) {
    let response: any;
    let urlToUse = url?.includes('/') ? `${url}` : '';
    let result: any;

    await allureStep(`do a get request to ${this.baseEndpoint}${urlToUse}`, async () => {
      response = await this.api.get(`${this.baseEndpoint}${urlToUse}`);
      const rawText = await response.text();
      if (response.ok()) {
        if( rawText && rawText.trim().length >0){
          try{
            const body = JSON.parse(rawText);
            await allureAttachment('Response', JSON.stringify(body, null, 2), 'application/json');
            result = { ...body, status: response.status() };
          } catch (e) {
            await allureAttachment('Response (Non JSON)', rawText, 'text/plain');
            result = { status: response.status() };
          }

        }else{
          await allureAttachment('Response (Empty)', 'Empty Body (No Content)', 'text/plain');
          const body = {};
          result = { ...body, status: response.status() };
        }
      } else {
        await allureAttachment('Response (Error)', rawText, 'text/plain');
        result = { status: response.status() };
      }
    });
    return result as ApiResponse<T>;
  }

  /**
   * Add a new employee
   * @param body 
   * @returns response
   */
  protected async post<T>(body: unknown) {
    let response: any;
    let result: any;
    await allureStep(`do a post request to ${this.baseEndpoint}`, async () => {
      allureAttachment('Payload', JSON.stringify(body, null, 2), 'application/json');
      response = await this.api.post(this.baseEndpoint, { data: body });
      const bodyResponse = await response.json();
      result = { ...bodyResponse, status: response.status() };
      
      allureAttachment('Response', JSON.stringify(response.json(), null, 2), 'application/json');
      expect(response.ok()).toBeTruthy();
    });
    return result as ApiResponse<T>;
  }

  /**
   * Update an employee
   * @param body 
   * @returns response
   */
  protected async put<T>(body: unknown) {
    let response: any;
    let result: any;
    await allureStep(`do a put request to ${this.baseEndpoint}`, async () => {
      allureAttachment('Payload', JSON.stringify(body, null, 2), 'application/json');
      response = response = await this.api.put(`${this.baseEndpoint}`, { data: body });
       const bodyResponse = await response.json();
      result = { ...bodyResponse, status: response.status() };
      allureAttachment('Response', JSON.stringify(bodyResponse, null, 2), 'application/json');
      expect(response.ok()).toBeTruthy();
    });
    return result as ApiResponse<T>;
  }

  /**
   * Delete an employee
   * @param id 
   * @returns response
   */
  protected async delete(id?: string) {
    let response: any;
    await allureStep(`do a delete request to ${this.baseEndpoint}${id ? `/${id}` : ''}`, async () => {
      response = await this.api.delete(`${this.baseEndpoint}${id ? `/${id}` : ''}`);
      if (response.ok())
        await allureAttachment(`Sucess Deletion of id ${id}`, "OK", 'application/json');
    });
    return await response;
  }

  /**
   * Post request without validation
   * @param body 
   * @returns response
   */
  protected async postRaw(body: unknown) {
    let response: any;
    await allureStep(`Do a post request to${this.baseEndpoint}`, async () => {
      allureAttachment('Payload', JSON.stringify(body, null, 2), 'application/json');
      response = await this.api.post(this.baseEndpoint, { data: body });
      allureAttachment('Response', JSON.stringify(response.json()), 'application/json');
    });
    return await response;
  }

  /**
   * Put request without validation
   * @param body 
   * @returns response
   */
  protected async putRaw(body: unknown) {
    let response: any;
    await allureStep(`Do a post request to${this.baseEndpoint}`, async () => {
      allureAttachment('Payload', JSON.stringify(body, null, 2), 'application/json');
      response = await this.api.put(this.baseEndpoint, { data: body });
      allureAttachment('Response', JSON.stringify(response.json()), 'application/json');
    })
    return await response;
  }
}