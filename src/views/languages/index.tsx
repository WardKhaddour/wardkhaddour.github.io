'use client'

import { SectionHeader } from '@/components/section-header'
import { SectionDescription } from '@/components/setion-description'
import { languages } from '@/data/languages'
import { cn } from '@/utils/cn'

type Props = {
  className?: string
}

export const Languages: React.FC<Props> = ({ className = '' }) => {
  return (
    <section id='languages' className={cn('py-20', className)}>
      <div className='container mx-auto'>
        <div className='mb-16 text-center'>
          <SectionHeader>Languages</SectionHeader>
          <SectionDescription>
            Languages I speak and my proficiency levels
          </SectionDescription>
        </div>

        <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3'>
          {languages.map((lang, index) => (
            <div
              key={index}
              className={cn(
                'rounded-xl p-6 shadow-lg transition-shadow hover:shadow-xl',
                'bg-surface dark:bg-dark-surface text-center',
              )}
            >
              <h3 className='text-text dark:text-dark-text text-xl font-semibold'>
                {lang.name}
              </h3>
              <p className='text-text-secondary dark:text-dark-text-muted mt-2 text-sm'>
                {lang.level}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
