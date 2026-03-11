const mongoose = require('mongoose');

// Blueprint for performance data
const PerformanceSchema = new mongoose.Schema({
    userId: { 
        type: String, 
        required: true 
    },
    evacuationTime: { 
        type: Number, 
        required: true
    }, 
    mistakesCount: { 
        type: Number, 
        default: 0
    },
    successStatus: { 
        type: Boolean, 
        default: false
    },
    timestamp: { 
        type: Date, 
        default: Date.now
    }
});

// Export the model
module.exports = mongoose.model('Performance', PerformanceSchema);