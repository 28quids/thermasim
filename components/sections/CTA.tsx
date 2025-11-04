import Button from '@/components/ui/Button'

interface CTAProps {
  title?: string
  description?: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
}

export default function CTA({
  title = 'Ready to Ensure Compliance?',
  description = "Get your Part O compliance assessment started today. We'll respond within 24 hours.",
  primaryButtonText = 'Get a Free Quote',
  primaryButtonHref = '/contact',
  secondaryButtonText,
  secondaryButtonHref,
}: CTAProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary-800">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {title}
          </h2>
          <p className="text-lg md:text-xl mb-8 text-primary-100">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={primaryButtonHref} size="lg">
              {primaryButtonText}
            </Button>
            {secondaryButtonText && secondaryButtonHref && (
              <Button
                href={secondaryButtonHref}
                variant="outline"
                size="lg"
                className="bg-white/10 border-white text-white hover:bg-white hover:text-primary"
              >
                {secondaryButtonText}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
