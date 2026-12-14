import { Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useI18n } from '@/i18n'

const copy = {
  ar: { title: 'حول DawraLab', description: 'مختبر تفاعلي ثلاثي الأبعاد للدوائر الكهربائية والروبوتات، يعمل مباشرةً في المتصفح. صمّم الدوائر، وصِل المكوّنات، واستكشف سلوك الأنظمة الكهربائية والروبوتية في مساحة عمل تعليمية.' , notice: 'مبني على مشروع مفتوح المصدر بترخيص MIT، وتمت إعادة تصميمه وتطويره بشكل مستقل.' },
  en: { title: 'About DawraLab', description: 'A browser-based 3D laboratory for electrical circuits and robotics. Design circuits, connect components and explore how electrical and robotic systems behave in an interactive learning workspace.', notice: 'Built on an open-source project under the MIT License, then independently redesigned and developed.' },
  fr: { title: 'À propos de DawraLab', description: 'Un laboratoire 3D de circuits électriques et de robotique accessible directement dans le navigateur. Concevez des circuits, reliez des composants et explorez le fonctionnement des systèmes électriques et robotiques dans un espace d’apprentissage interactif.', notice: 'Fondé sur un projet open source sous licence MIT, puis repensé et développé de manière indépendante.' },
} as const

export function AboutDialog() {
  const { lang } = useI18n()
  const content = copy[lang]
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label={content.title}>
          <Info className="size-5" />
        </Button>
      </DialogTrigger>
      <DialogContent dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <DialogHeader>
          <DialogTitle>{content.title}</DialogTitle>
        </DialogHeader>
        <p className="text-sm leading-7 text-muted-foreground">{content.description}</p>
        <p className="border-t border-border pt-3 text-xs leading-6 text-muted-foreground">{content.notice}</p>
      </DialogContent>
    </Dialog>
  )
}
