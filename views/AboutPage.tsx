
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Page } from '../types';

const AboutPage: React.FC<{ setPage: (page: Page) => void }> = ({ setPage }) => {
    const { theme } = useTheme();

    const Highlight = ({ children }: { children: React.ReactNode }) => (
        <span className={`font-bold ${theme === 'green' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{children}</span>
    );

    return (
        <div className="bg-white dark:bg-gray-900 py-16 sm:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-center text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
                        The Science of <Highlight>D.I. Grow</Highlight>
                    </h1>
                    <p className="mt-6 text-center text-xl text-gray-600 dark:text-gray-300">
                        A revolution in organic fertilization, crafted for the modern farmer.
                    </p>
                    
                    <div className="mt-12 prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
                        <p>
                            D.I. Grow is a liquid organic foliar fertilizer extracted from <Highlight>Acadian Seaweed</Highlight>, created using a specialized US formula. It's exceptionally rich in a complete and well-balanced profile of Macro and Micro elements, growth stimulants, chelated micro-nutrients, and humic acid. This powerful combination makes it more than just a fertilizer—it's a comprehensive plant health solution.
                        </p>
                        
                        <figure className="my-8">
                            <img src="https://images.unsplash.com/photo-1620216524584-3c5b9d3b5b82?auto=format&fit=crop&w=800&q=80" alt="Farmer in a field with healthy crops" className="rounded-lg shadow-md w-full" />
                            <figcaption className="text-center mt-2 text-sm text-gray-500 dark:text-gray-400">A farmer showing the successful results after using D.I. Grow fertilizers in Kenya.</figcaption>
                        </figure>

                        <h2>Our Background</h2>
                        <p>
                           The overuse of inorganic (chemical) fertilizers has often led to land degradation and hard soils, making them less responsive. Recognizing this challenge, D.I. Grow was developed to provide a balanced, organic solution. Proper crop growth requires 16 essential ionic elements (both macro and micro), along with growth regulators. D.I. Grow is formulated to supply these crucial components in a form that plants can easily absorb, restoring soil health and boosting plant vitality.
                        </p>
                        
                        <h2>Functions of D.I. Grow</h2>
                        <ul>
                            <li><strong>Complement Fertilizer:</strong> It supplements basic fertilizers, allowing for a reduction in chemical fertilizer use by up to 30%.</li>
                            <li><strong>Growth Stimulation:</strong> It accelerates vegetative growth, stimulates flowering, and helps prevent the premature fall of flowers and fruits.</li>
                            <li><strong>Soil Conditioner:</strong> It helps repair the physical nature of soil, gradually making it more friable and healthy.</li>
                        </ul>

                        <h2>The D.I. Grow Advantage</h2>
                        <ul>
                            <li><strong>Natural and Safe:</strong> It is organic, non-toxic, and environmentally friendly.</li>
                            <li><strong>Complete Nutrition:</strong> Provides a well-balanced mix of macro and micro-nutrients.</li>
                            <li><strong>Growth Hormones:</strong> Contains natural growth regulators (auxins, cytokine, gibberellins) to enhance plant development.</li>
                            <li><strong>Easily Absorbed:</strong> Its ionic form is quickly absorbed by plants through their leaves.</li>
                            <li><strong>Versatile:</strong> Suitable for all types of crops and can be mixed with most pesticides and fungicides.</li>
                        </ul>

                        <p>
                            Our mission is to deliver high-quality fertilizers that enable agricultural cultivators to boost their returns through higher yields at a low cost. Now is the time for the farmer to smile!
                        </p>
                         <div className="text-center mt-12">
                            <button
                                onClick={() => setPage('shop')}
                                className={`px-10 py-4 text-lg font-semibold text-white rounded-full shadow-lg transition-transform transform hover:scale-105 ${theme === 'green' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
                            >
                                See Our Products
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
