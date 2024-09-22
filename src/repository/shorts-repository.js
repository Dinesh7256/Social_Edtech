import Short from '../models/shorts.js';

class ShortRepository {
    async create(data) {
      const short = new Short(data);
      return short.save();
    }
  
    async findAll() {
      return Short.find().populate('user').exec();
    }
  
    async findById(id) {
      return Short.findById(id).populate('user').exec();
    }
  
    async update(id, data) {
      return Short.findByIdAndUpdate(id, data, { new: true });
    }
  
    async delete(id) {
      return Short.findByIdAndDelete(id);
    }
  }
  
export default ShortRepository;