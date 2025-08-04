import { FaCheck, FaStar, FaRocket } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { Button } from "../components/ui";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const PricingPage = () => {
  useDocumentTitle("Pricing Plans - AI Gen | Choose Your Perfect Plan");
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "forever",
      description: "Perfect for trying out our AI tools",
      features: [
        "5 AI image generations per month",
        "Basic image styles",
        "Standard resolution (512x512)",
        "Community support",
        "Personal use only",
      ],
      buttonText: "Get Started",
      buttonVariant: "secondary" as const,
      popular: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "Ideal for professionals and small teams",
      features: [
        "500 AI image generations per month",
        "All image styles and filters",
        "High resolution (1024x1024)",
        "Priority support",
        "Commercial use included",
        "API access",
        "Custom prompts",
        "Batch processing",
      ],
      buttonText: "Start Pro Trial",
      buttonVariant: "primary" as const,
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "per month",
      description: "For large teams and businesses",
      features: [
        "Unlimited AI generations",
        "All premium features",
        "Ultra-high resolution (2048x2048)",
        "24/7 dedicated support",
        "White-label solutions",
        "Custom AI model training",
        "Advanced analytics",
        "Team collaboration tools",
        "SLA guarantee",
      ],
      buttonText: "Contact Sales",
      buttonVariant: "secondary" as const,
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "Can I change my plan anytime?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "What happens if I exceed my monthly limit?",
      answer:
        "You can purchase additional credits or upgrade to a higher plan. We'll notify you before you reach your limit.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "We offer a 30-day money-back guarantee for all paid plans. No questions asked.",
    },
    {
      question: "Is there a free trial for paid plans?",
      answer:
        "Yes, we offer a 7-day free trial for Pro and Enterprise plans. No credit card required.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20 lg:px-16">
      {/* Hero Section */}
      <div className="mb-16 text-center">
        <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)] md:text-lg">
          Pricing Plans
        </span>
        <h1 className="my-8 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl lg:text-6xl">
          Choose Your Perfect Plan
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-gray-500 sm:text-xl">
          Start free and scale as you grow. All plans include our core AI
          features with different usage limits and support levels.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mb-20 grid gap-8 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-3xl border-2 bg-white p-8 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.1)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-4px_rgba(255,48,103,0.2)] ${
              plan.popular
                ? "border-pink-500 ring-4 ring-pink-500/20"
                : "border-white"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-500 to-red-500 px-4 py-2 text-sm font-semibold text-white">
                  <FaStar className="h-3 w-3" />
                  Most Popular
                </div>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                {plan.price !== "Free" && (
                  <span className="ml-2 text-gray-500">/{plan.period}</span>
                )}
              </div>
              <p className="mt-2 text-gray-600">{plan.description}</p>
            </div>

            <ul className="mb-8 space-y-4">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start">
                  <div className="mt-1 mr-3 flex h-5 w-5 items-center justify-center rounded-full bg-green-100">
                    <FaCheck className="h-3 w-3 text-green-600" />
                  </div>
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>

            <Button variant={plan.buttonVariant} className="w-full">
              {plan.buttonText}
            </Button>
          </div>
        ))}
      </div>

      {/* Features Comparison */}
      <div className="mb-20">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-white px-6 py-2 text-sm font-semibold text-pink-500 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.3)]">
            Why Choose Us
          </span>
          <h2 className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl">
            Powerful Features for Everyone
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: HiSparkles,
              title: "AI-Powered",
              description: "Latest AI technology for stunning results",
            },
            {
              icon: FaRocket,
              title: "Fast Generation",
              description: "Create images in seconds, not hours",
            },
            {
              icon: FaStar,
              title: "High Quality",
              description: "Professional-grade image output",
            },
            {
              icon: FaCheck,
              title: "Easy to Use",
              description: "Simple interface, powerful results",
            },
          ].map((feature, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-red-500 text-white">
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mb-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto max-w-3xl space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border-2 border-white bg-white p-6 shadow-[0_10px_20px_-4px_rgba(255,48,103,0.1)]"
            >
              <h3 className="mb-3 text-lg font-semibold text-gray-900">
                {faq.question}
              </h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 p-8 text-center text-white sm:p-12">
        <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mb-8 text-lg opacity-90">
          Join thousands of creators using our AI tools to bring their ideas to
          life.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button
            variant="secondary"
            className="bg-white text-pink-500 hover:bg-gray-100"
          >
            Start Free Trial
          </Button>
          <Button
            variant="secondary"
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-pink-500"
          >
            View All Features
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
