"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useContactForm } from "./contact/useContactForm";
import { FormStepProjectType } from "./contact/FormStepProjectType";
import { FormStepPreference } from "./contact/FormStepPreference";
import { FormStepDetails } from "./contact/FormStepDetails";
import { FormSuccess } from "./contact/FormSuccess";

/**
 * Formulário de contacto em 3 fases.
 * A lógica vive em ./contact/useContactForm; a UI de cada fase nos
 * componentes FormStep* / FormSuccess — aqui fica só a orquestração.
 */
export function ContactForm() {
  const { t, isEnglish } = useLanguage();
  const form = useContactForm();

  // reducedMotion="user": as animações das fases respeitam prefers-reduced-motion.
  return (
    <MotionConfig reducedMotion="user">
      <div className="rounded-[28px] border-[1.5px] border-ink bg-surface p-6 sm:p-10 relative overflow-hidden">
        {form.draftRestored && form.submitStatus !== "success" && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-full bg-highlight px-5 py-2.5 text-sm text-accent-ink" role="status">
            <span>{isEnglish ? "We restored what you had written." : "Recuperámos o que tinha escrito."}</span>
            <button type="button" onClick={form.discardDraft} className="cursor-pointer font-semibold underline underline-offset-4">
              {isEnglish ? "Start over" : "Começar de novo"}
            </button>
          </div>
        )}

        {/* Barra de Progresso por Fases */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-text-secondary mb-3">
            <span className="font-mono text-sm text-ink">
              {t.contact.form.steps.phase.replace("{current}", String(form.currentStep))}
            </span>
            <span className="text-text-muted">
              {form.currentStep === 1 && t.contact.form.steps.titles[0]}
              {form.currentStep === 2 && t.contact.form.steps.titles[1]}
              {form.currentStep === 3 && t.contact.form.steps.titles[2]}
            </span>
          </div>

          {/* Stepper visual */}
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((step) => {
              const isCompleted = form.currentStep > step;
              const isCurrent = form.currentStep === step;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    if (step < form.currentStep) form.goToStep(step as 1 | 2 | 3);
                  }}
                  disabled={step > form.currentStep}
                  aria-label={
                    isEnglish
                      ? `Step ${step} of 3${isCurrent ? " (current)" : isCompleted ? " (done, go back)" : ""}`
                      : `Passo ${step} de 3${isCurrent ? " (atual)" : isCompleted ? " (concluído, voltar)" : ""}`
                  }
                  aria-current={isCurrent ? "step" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCompleted
                      ? "bg-accent cursor-pointer hover:opacity-80"
                      : isCurrent
                      ? "bg-accent shadow-sm"
                      : "bg-surface-hover cursor-not-allowed"
                  }`}
                  title={t.contact.form.steps.goToPhase.replace("{step}", String(step))}
                />
              );
            })}
          </div>
        </div>

        {/* SUCESSO: Ecrã de Confirmação */}
        {form.submitStatus === "success" ? (
          <FormSuccess form={form} />
        ) : (
          <form onSubmit={form.handleSubmit} noValidate>
            {/* Campo oculto anti-spam */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="honeypot"
                value={form.formData.honeypot}
                onChange={form.handleInputChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {/* Mensagem de Erro de Servidor */}
            {form.submitStatus === "error" && (
              <div className="mb-6 rounded-[20px] border border-destructive/30 bg-destructive/10 p-4 text-destructive text-xs flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-destructive text-white font-bold text-xs">
                  !
                </span>
                <span>{form.serverMessage}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {form.currentStep === 1 && <FormStepProjectType key="step1" form={form} />}
              {form.currentStep === 2 && <FormStepPreference key="step2" form={form} />}
              {form.currentStep === 3 && <FormStepDetails key="step3" form={form} />}
            </AnimatePresence>
          </form>
        )}
      </div>
    </MotionConfig>
  );
}
