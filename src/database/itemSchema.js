import mongoose from "mongoose";
const{Schema} = mongoose;



var itemSchema = new mongoose.Schema({

    name: {type: String, required:true},
    description: {type: String, required: true},
    ingredients: {type:[String], required:true},
    allergens:{type: [String], required:true},
    size: {
        unit: {
            type: String,
            enum: ["pc", "kg", "g"],
            required: true
        },
        value: {
            type: Number,
            required: true
        }
    },
    price: {
        rupee: {
            type: Number,
            required: true,
            default: 0
        },
        paise: {
            type: Number,
            required: true,
            default: 0
        }
    },
    discountedPrice: {
            type: Number,
            default: 0
        
    },
    vegetarian: {type: Boolean, default: false},
    vegan: {type: Boolean, default: false},
    stock: {
        type: Number,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: function(){
            return this.stock >0;
        },
        required: true
    },
    tags: {
        type: [String]
    },
    imageURL: String,
    gallery: [String],
    reviews: [{
        review: {
            type: String
        },
        rating:{
            type: Number,
            required: true,
            min: 0,
            max: 5
        },
        baker: {
            type: Schema.Types.ObjectId,
            ref: "Baker",
            required: true
            
        }
    },
    {timestamps: true}]
});

mongoose.model('Item', itemSchema);

export default mongoose.model('Item');