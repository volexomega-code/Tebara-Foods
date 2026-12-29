'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { BRAND_LOGO_PATH } from '@/lib/seed-data';
import { getDictionary } from '@/lib/i18n';
import { localizePath } from '@/lib/domain';
import { useShortlist } from '@/components/providers/AppProviders';
import type { Locale } from '@/lib/types';

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname() || `/${locale}`;
  const isRtl = locale === 'ar';
  const targetLocale: Locale = locale === 'en' ? 'ar' : 'en';
  const jobsHref = `/${locale}/contact#jobs`;
  const [jobsSelected, setJobsSelected] = useState(false);
  const viewingJobs = pathname === `/${locale}/contact` && jobsSelected;
  const [suffix, setSuffix] = useState('');
  const switchHref = localizePath(pathname, targetLocale) + suffix;
  function currentSuffix() {
    const { search, hash } = window.location;
    const params = new URLSearchParams(search);
    const allowed = new URLSearchParams();
    for (const key of ['country','channel','product','category','q','from']) {
      const value = params.get(key);
      if (value && value.length < 300) allowed.set(key,value);
    }
    return (allowed.size ? '?' + allowed.toString() : '') + hash;
  }

  useEffect(() => {
    const updateSection = () => { setJobsSelected(window.location.hash === '#jobs'); setSuffix(currentSuffix()); };
    updateSection();
    window.addEventListener('hashchange', updateSection);
    window.addEventListener('popstate', updateSection);
    return () => {
      window.removeEventListener('hashchange', updateSection);
      window.removeEventListener('popstate', updateSection);
    };
  }, [pathname]);

  const { totalCount, setDrawerOpen } = useShortlist();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [dropdownState, setDropdownState] = useState<{
    id: 'about' | 'products' | 'work';
    path: string;
  } | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const mobileMenuOpen = mobileMenuPath === pathname;
  const openDropdown = dropdownState?.path === pathname ? dropdownState.id : null;

  const setMobileMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setMobileMenuPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen = typeof next === 'function' ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const toggleDropdown = (id: 'about' | 'products' | 'work') => {
    setDropdownState((prev) =>
      prev && prev.path === pathname && prev.id === id ? null : { id, path: pathname }
    );
  };

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownState(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownState(null);
        setMobileMenuPath(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === `/${locale}` : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#454955]/10">
      <div
        ref={navRef}
        className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-3 max-[380px]:gap-1 max-[380px]:px-2"
      >
        <Link
          href={`/${locale}`}
          aria-label={`${dict.brandName} — ${dict.nav.home}`}
          className="shrink-0 py-1.5 rounded-[10px] focus-visible:outline-2 focus-visible:outline-[#3F7D20]"
        >
          <Image
            src={BRAND_LOGO_PATH}
            alt={dict.brandName}
            width={156}
            height={52}
            priority
            className="w-[128px] max-[380px]:w-[106px] sm:w-[144px] h-auto object-contain"
          />
        </Link>

        <nav
          aria-label={isRtl ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden xl:flex items-center gap-0.5 xl:max-[1360px]:[&>a]:px-1.5 xl:max-[1360px]:[&>div>button]:px-1.5"
        >
          <Link
            href={`/${locale}`}
            className={`whitespace-nowrap shrink-0 px-2.5 py-2 text-sm font-medium transition-colors border-b-2 ${
              isActive(`/${locale}`)
                ? 'border-[#3F7D20] text-[#3F7D20]'
                : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
            }`}
          >
            {dict.nav.home}
          </Link>

          {(
            [
              {
                id: 'about' as const,
                label: dict.nav.about,
                prefix: `/${locale}/about`,
                items: dict.dropdowns.aboutItems,
              },
              {
                id: 'products' as const,
                label: dict.nav.products,
                prefix: `/${locale}/products`,
                items: dict.dropdowns.productsItems,
              },
              {
                id: 'work' as const,
                label: dict.nav.workWithUs,
                prefix: `/${locale}/work-with-us`,
                items: dict.dropdowns.workItems,
              },
            ] as const
          ).map((menu) => (
            <div key={menu.id} className="relative shrink-0">
              <button
                type="button"
                aria-expanded={openDropdown === menu.id}
                onClick={() => toggleDropdown(menu.id)}
                className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-2.5 py-2 text-sm font-medium transition-colors border-b-2 ${
                  isActive(menu.prefix) || (menu.id === 'products' && isActive('/'+locale+'/recipes'))
                    ? 'border-[#3F7D20] text-[#3F7D20]'
                    : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
                }`}
              >
                <span>{menu.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 stroke-[2] transition-transform ${
                    openDropdown === menu.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === menu.id && (
                <div className="absolute top-full start-0 mt-2 w-80 space-y-1 bg-white border border-[#454955]/15 rounded-[10px] shadow-xl p-2 z-50">
                  {menu.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDropdownState(null)}
                      className="block px-3.5 py-2.5 rounded-[10px] hover:bg-[#F3EFF5] transition-colors"
                    >
                      <span className="block text-sm font-semibold text-[#454955]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#454955]/75 mt-0.5 leading-relaxed">
                        {item.desc}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link
            href={`/${locale}/quality`}
            className={`whitespace-nowrap shrink-0 px-2.5 py-2 text-sm font-medium transition-colors border-b-2 ${
              isActive(`/${locale}/quality`)
                ? 'border-[#3F7D20] text-[#3F7D20]'
                : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
            }`}
          >
            {dict.nav.quality}
          </Link>

          <Link
            href={`/${locale}/resources`}
            className={`whitespace-nowrap shrink-0 px-2.5 py-2 text-sm font-medium transition-colors border-b-2 ${
              isActive(`/${locale}/resources`)
                ? 'border-[#3F7D20] text-[#3F7D20]'
                : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
            }`}
          >
            {dict.nav.resources}
          </Link>

          {[
            { href: jobsHref, label: dict.nav.jobs, active: viewingJobs },
            { href: `/${locale}/contact`, label: dict.nav.contact, active: isActive(`/${locale}/contact`) && !viewingJobs },
          ].map(item => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? 'location' : undefined}
              onNavigate={() => {
                setDropdownState(null);
                setJobsSelected(item.href === jobsHref);
              }}
              className={`whitespace-nowrap shrink-0 px-2.5 py-2 text-sm font-medium transition-colors border-b-2 ${
                item.active
                  ? 'border-[#3F7D20] text-[#3F7D20]'
                  : 'border-transparent text-[#454955] hover:text-[#3F7D20]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 max-[380px]:gap-1 shrink-0">
          <Link
            href={switchHref}
            prefetch={false}
            onClick={e => {
              if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              window.dispatchEvent(new Event('tebara-language'));
              window.location.assign(localizePath(pathname,targetLocale)+currentSuffix());
            }}
            aria-label={`Switch language to ${dict.nav.languageSwitchLabel}`}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-2.5 max-[380px]:px-1 py-2 rounded-[10px] text-xs sm:text-sm font-medium text-[#454955] hover:bg-[#F3EFF5] hover:text-[#3F7D20] transition-colors"
          >
            <Globe className="w-4 h-4 stroke-[1.75] text-[#3F7D20]" />
            <span lang={targetLocale} dir={isRtl ? 'ltr' : 'rtl'} className="language-name">{dict.nav.languageSwitchLabel}</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`${dict.nav.inquiryShortlist} (${totalCount})`}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full border border-[#454955]/20 hover:border-[#3F7D20]/50 text-sm font-medium text-[#454955] transition-colors"
          >
            <ClipboardList className="w-4 h-4 stroke-[1.75] text-[#3F7D20]" />
            <span data-testid="shortlist-counter" className="tabular-nums font-semibold">
              {totalCount}
            </span>
          </button>

          <Link
            href={`/${locale}/contact#rfq-form`}
            onNavigate={() => setJobsSelected(false)}
            className="whitespace-nowrap shrink-0 hidden sm:inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full bg-[#3F7D20] hover:bg-[#326619] text-white text-sm font-semibold transition-colors"
          >
            <span>{dict.nav.startInquiry}</span>
            <ArrowIcon className="w-4 h-4 stroke-[2]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            data-testid="mobile-menu-toggle"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#454955]/20 text-[#454955]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          data-testid="mobile-menu-drawer"
          className="xl:hidden bg-white border-t border-[#454955]/10 px-4 py-5 space-y-4 shadow-lg max-h-[80vh] overflow-y-auto"
        >
          <div className="flex flex-col space-y-1">
            {[
              { href: `/${locale}`, label: dict.nav.home },
              { href: `/${locale}/about`, label: dict.nav.about },
              ...dict.dropdowns.productsItems,
              { href: `/${locale}/work-with-us`, label: dict.nav.workWithUs },
              { href: `/${locale}/quality`, label: dict.nav.quality },
              { href: `/${locale}/resources`, label: dict.nav.resources },
              { href: jobsHref, label: dict.nav.jobs },
              { href: `/${locale}/contact`, label: dict.nav.contact },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onNavigate={() => {
                  setMobileMenuOpen(false);
                  setJobsSelected(item.href === jobsHref);
                }}
                className="px-3 py-2.5 rounded-[10px] text-sm font-medium text-[#454955] hover:bg-[#F3EFF5]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-[#454955]/10 pt-3 space-y-2">
            <p className="px-3 text-xs font-semibold text-[#3F7D20]">
              {dict.nav.workWithUs}
            </p>
            <div className="grid grid-cols-2 gap-2 px-1">
              {dict.dropdowns.workItems.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-[10px] bg-[#F3EFF5] text-xs font-medium text-[#454955] hover:text-[#3F7D20]"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={`/${locale}/contact#rfq-form`}
            onNavigate={() => {
              setMobileMenuOpen(false);
              setJobsSelected(false);
            }}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#3F7D20] text-white text-sm font-semibold"
          >
            <span>{dict.nav.startInquiry}</span>
            <ArrowIcon className="w-4 h-4 stroke-[2]" />
          </Link>
        </div>
      )}
    </header>
  );
}
