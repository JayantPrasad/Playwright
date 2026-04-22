class ApiUtils
{
    constructor(request1)
    {
        this.request1 = request1;
    }

    async getToken( payload)
    {
    const response = await this.request1.post('https://rahulshettyacademy.com/api/ecom/auth/login', { data: payload });
    const responseBody = await response.json();
    const token = responseBody.token;
    console.log(token);
    return token;
    }
}

module.exports = { ApiUtils };