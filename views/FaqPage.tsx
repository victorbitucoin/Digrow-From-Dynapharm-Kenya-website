
import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme } = useTheme();

    return (
        <div className="border-b dark:border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left py-6 flex justify-between items-center focus:outline-none"
            >
                <span className="text-xl font-medium text-gray-800 dark:text-gray-100">{question}</span>
                <span className={`transform transition-transform duration-300 text-gray-500 dark:text-gray-400 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
                <div className="pb-6 prose dark:prose-invert text-gray-600 dark:text-gray-300">
                    {children}
                </div>
            </div>
        </div>
    );
};


const FaqPage: React.FC = () => {
    return (
        <div className="bg-gray-50 dark:bg-gray-900 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-center text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mt-4 text-center text-xl text-gray-600 dark:text-gray-300">
                        Have questions? We have answers. If you don't find what you're looking for, feel free to contact us.
                    </p>

                    <div className="mt-12">
                        <FaqItem question="What is D.I. Grow?">
                            <p>D.I. Grow is a high-quality liquid organic fertilizer made from Acadian Seaweed. It's designed to provide balanced nutrition to plants during their different growth stages.</p>
                        </FaqItem>
                        <FaqItem question="What is the difference between D.I. Grow Green and Red?">
                            <p><strong>D.I. Grow Green</strong> is a "Grow Booster" used during the vegetative phase to promote the growth of leaves, stems, and roots. <strong>D.I. Grow Red</strong> is a "Flower & Fruit Enhancer" used during the generative phase to encourage flowering and fruit development.</p>
                        </FaqItem>
                        <FaqItem question="How do I apply D.I. Grow?">
                            <p>D.I. Grow is a foliar fertilizer, which means it is typically mixed with water and sprayed directly onto the leaves of the plants. Application rates vary depending on the crop. Detailed instructions can be found in our Crop Application Guides.</p>
                        </FaqItem>
                        <FaqItem question="Is D.I. Grow safe and environmentally friendly?">
                            <p>Yes, it is natural, organic, non-toxic, and environmentally friendly. It's formulated to be effective while being safe for the ecosystem.</p>
                        </FaqItem>
                        <FaqItem question="Can I mix D.I. Grow with pesticides?">
                             <p>Yes, D.I. Grow is formulated to be compatible and mixable with most fungicides and pesticides, making it convenient for farmers.</p>
                        </FaqItem>
                         <FaqItem question="How can I purchase D.I. Grow products?">
                            <p>You can add products to your cart and check out through our partner store. For direct inquiries or bulk orders, you can contact us via the WhatsApp button available on our site.</p>
                        </FaqItem>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-12 border-t dark:border-gray-700 pt-8">Nutrient Information</h2>

                        <FaqItem question="What is the role of Nitrogen (N)?">
                          <p>Nitrogen stimulates vegetative growth, makes the plant greener, and is a key component of chlorophyll, protein, and fat. A deficiency can cause leaves to turn yellow, and plant growth to become slower and stunted.</p>
                        </FaqItem>
                        <FaqItem question="What is the role of Phosphorus (P)?">
                          <p>Phosphorus increases root growth, quickens flowering and fruit ripening, and is a core component of the cell nucleus. A deficiency can lead to poor roots and cause leaves, branches, and trunks to turn purple.</p>
                        </FaqItem>
                        <FaqItem question="What is the role of Potassium (K)?">
                          <p>Potassium helps in the translocation of photosynthesis products, hardens stems, improves fruit taste, and increases resistance to pests and disease. A deficiency can cause slow growth, weak stems, and the appearance of "burning" on the edge of lower leaves.</p>
                        </FaqItem>
                        <FaqItem question="What is the role of Calcium (Ca)?">
                          <p>Calcium stimulates the growth of new tissues (meristem) and hardens the woody parts of the plant. A deficiency leads to improper growth of young leaves, which may become wrinkled and dry.</p>
                        </FaqItem>
                        <FaqItem question="What is the role of Magnesium (Mg)?">
                          <p>Magnesium is a central component of chlorophyll and activates enzymes for carbohydrate metabolism. A deficiency causes old leaves to turn yellow with brown/red spots, while the leaf stalk may remain green.</p>
                        </FaqItem>
                        <FaqItem question="What is the role of Sulphur (S)?">
                          <p>Sulphur is a component of protein and vitamins and is required for root nodule formation in bean crops. A deficiency can cause leaves to develop a chartreuse color, and the plant's trunk may become fibrous and small.</p>
                        </FaqItem>
                        <FaqItem question="What about micro-nutrients like Iron (Fe), Manganese (Mn), Copper (Cu), and Zinc (Zn)?">
                           <p>These are essential in small amounts for critical functions. <strong>Iron (Fe)</strong> is vital for chlorophyll formation. <strong>Manganese (Mn)</strong> is also part of chlorophyll and stimulates seed germination. <strong>Copper (Cu)</strong> is important for enzyme systems and chlorophyll formation. <strong>Zinc (Zn)</strong> is crucial for enzyme systems and preventing stunted growth. Deficiencies in these can cause various forms of yellowing (chlorosis), stunted growth, and poor seed/fruit formation.</p>
                        </FaqItem>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FaqPage;
