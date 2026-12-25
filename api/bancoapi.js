export class bancoapi {
  constructor(request) {
    this.request = request;
  }

   depositar(token, amount, description) {
    return this.request.post('/api/banking/deposits', {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
}
