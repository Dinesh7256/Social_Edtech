import ShortRepository from "../repository/shorts-repository.js";

class ShortService {
    constructor() {
      this.shortRepository = new ShortRepository();
    }
  
    async uploadShort(data) {
      return this.shortRepository.create(data);
    }
  
    async getAllShorts() {
      return this.shortRepository.findAll();
    }
  
    async getShortById(id) {
      return this.shortRepository.findById(id);
    }
  
    async updateShort(id, data) {
      return this.shortRepository.update(id, data);
    }
  
    async deleteShort(id) {
      return this.shortRepository.delete(id);
    }
  }
  
  export default ShortService;