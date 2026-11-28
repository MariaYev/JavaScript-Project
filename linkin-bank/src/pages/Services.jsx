import { useNavigate } from 'react-router-dom';
import './services.css';

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      id: 1,
      title: 'Money Transfer',
      description: 'Send money quickly and securely.',
      icon: '↗',
      button: 'Transfer Money',
      action: () => navigate('/transactions'),
    },
    {
      id: 2,
      title: 'Card Management',
      description: 'View and manage your bank card.',
      icon: '▣',
      button: 'View Card',
      action: () => navigate('/dashboard'),
    },
    {
      id: 3,
      title: 'Savings Account',
      description: 'Manage your savings and track your progress.',
      icon: '€',
      button: 'View Savings',
      action: () => navigate('/dashboard'),
    },
    {
      id: 4,
      title: 'Bill Payments',
      description: 'Pay your regular bills in one place.',
      icon: '✓',
      button: 'Pay a Bill',
      action: () => navigate('/bill-payment'),
    },
  ];

  return (
    <main className="services-page">
      <header className="services-header">
        <h1>Our Services</h1>
        <p>Explore the banking services available to you.</p>
      </header>

      <section className="services-grid">
        {services.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="service-icon">{service.icon}</div>

            <h2>{service.title}</h2>

            <p>{service.description}</p>

            <button onClick={service.action}>
              {service.button}
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Services;