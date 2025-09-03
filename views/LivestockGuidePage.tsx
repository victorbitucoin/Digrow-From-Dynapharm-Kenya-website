
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const LivestockGuidePage: React.FC = () => {
  const { theme } = useTheme();

  const Highlight = ({ children }: { children: React.ReactNode }) => (
    <span className={`font-bold ${theme === 'green' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>{children}</span>
  );

  const Card: React.FC<{ title: string, children: React.ReactNode, imageSrc: string }> = ({ title, children, imageSrc }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <img src={imageSrc} alt={title} className="w-full h-48 object-cover"/>
        <div className="p-6">
            <h3 className={`text-2xl font-bold mb-3 ${theme === 'green' ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>{title}</h3>
            <div className="prose dark:prose-invert text-gray-600 dark:text-gray-300">
                {children}
            </div>
        </div>
    </div>
  );

  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            D.I. Grow for <Highlight>Livestock & Fisheries</Highlight>
          </h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            D.I. Grow Green is not just for plants. Its organic, non-toxic composition makes it an excellent nutritional supplement for animals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <Card title="Fisheries" imageSrc="https://images.unsplash.com/photo-1594248888998-3329f55e25a8?auto=format&fit=crop&w=600&q=80">
                <p>Using D.I. Grow Green in ponds can significantly boost aquatic health.</p>
                <strong>Benefits:</strong>
                <ul>
                    <li>Increases development of phytoplankton and zooplankton (natural food).</li>
                    <li>Increases vitality and appetite.</li>
                    <li>Boosts immunity from diseases.</li>
                </ul>
                <strong>Application:</strong>
                <ul>
                    <li><strong>Soil Ponds:</strong> During pond preparation, apply 3 liters/Ha to grow natural plankton before adding fish.</li>
                    <li><strong>Breeding/Enlargement:</strong> For supplementary feeding, mix 1 tablespoon with 3kg of feed.</li>
                </ul>
            </Card>

            <Card title="Cattle (Ruminants)" imageSrc="https://images.unsplash.com/photo-1590526136923-d020d5e3371f?auto=format&fit=crop&w=600&q=80">
                <p>For cows, goats, and sheep.</p>
                <strong>Benefits:</strong>
                <ul>
                    <li>Increases appetite and encourages growth.</li>
                    <li>Improves disease immunity.</li>
                    <li>Increases the biological value of feed.</li>
                </ul>
                <strong>Application:</strong>
                <ul>
                    <li><strong>In Drinking Water:</strong> Mix 1 tbsp D.I. Grow Green + 5-10 liters of water + salt. Give once a day.</li>
                    <li><strong>In Feed:</strong> Mix 1 tbsp D.I. Grow Green per kg of feed with sufficient water.</li>
                </ul>
            </Card>
            
            <Card title="Poultry" imageSrc="https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=600&q=80">
                <p>For chickens, ducks, and quail.</p>
                 <strong>Benefits:</strong>
                <ul>
                    <li>Promotes faster growth and better health.</li>
                    <li>Increases disease resistance.</li>
                    <li>Can improve yolk quality.</li>
                </ul>
                <strong>Application:</strong>
                <ul>
                    <li><strong>In Drinking Water:</strong> After 4-7 days from hatching, mix 1 tbsp D.I. Grow Green per 10 liters of water. Give once a day and replace any remains after 24 hours.</li>
                </ul>
            </Card>

            <Card title="Pigs (Omnivores)" imageSrc="https://images.unsplash.com/photo-1516421639917-a06d33818a2d?auto=format&fit=crop&w=600&q=80">
                <p>Effective supplement for pigs.</p>
                <strong>Benefits:</strong>
                <ul>
                    <li>Stimulates appetite for better growth.</li>
                    <li>Improves overall health and vitality.</li>
                </ul>
                <strong>Application:</strong>
                <ul>
                    <li><strong>In Feed:</strong> Mix 1 tbsp of D.I. Grow Green per kg of feed with sufficient water. Give once a day.</li>
                </ul>
            </Card>

        </div>
      </div>
    </div>
  );
};

export default LivestockGuidePage;
