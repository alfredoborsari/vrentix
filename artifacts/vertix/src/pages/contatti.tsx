import { useEffect } from "react";
import { useSearch } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useCreateQuote, getListQuotesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  firstName: z.string().min(1, "Nome obbligatorio"),
  lastName: z.string().min(1, "Cognome obbligatorio"),
  email: z.string().email("Email non valida"),
  phone: z.string().min(6, "Telefono obbligatorio"),
  carCategory: z.string().min(1, "Seleziona una categoria"),
  message: z.string().min(10, "Messaggio troppo breve (min. 10 caratteri)"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contatti() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  const carIdFromParams = params.get("carId");

  const createQuote = useCreateQuote();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      carCategory: "",
      message: "",
    },
  });

  useEffect(() => {
    if (carIdFromParams) {
      form.setValue("message", `Sono interessato all'auto con ID ${carIdFromParams}. Potete contattarmi per un preventivo?`);
    }
  }, [carIdFromParams, form]);

  function onSubmit(values: FormValues) {
    createQuote.mutate(
      {
        data: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phone: values.phone,
          carCategory: values.carCategory,
          carId: carIdFromParams ? parseInt(carIdFromParams, 10) : null,
          message: values.message,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: "Richiesta inviata!",
            description: "Ti risponderemo entro 24 ore lavorative.",
          });
          form.reset();
          queryClient.invalidateQueries({ queryKey: getListQuotesQueryKey() });
        },
        onError: () => {
          toast({
            title: "Errore nell'invio",
            description: "Riprova o contattaci direttamente al telefono.",
            variant: "destructive",
          });
        },
      }
    );
  }

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="border-b border-border/40 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 bg-primary rounded-full" />
              Contatti
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight">Richiedi il tuo preventivo</h1>
            <p className="mt-4 text-muted-foreground max-w-xl text-lg">
              Compila il modulo e un nostro consulente ti contattere' entro 24 ore lavorative.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <h2 className="text-xl font-bold mb-8">Modulo di contatto</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-quote">
                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Nome</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Marco"
                            className="glass border-border/60 rounded-xl focus:border-primary/60"
                            data-testid="input-first-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Cognome</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Bianchi"
                            className="glass border-border/60 rounded-xl focus:border-primary/60"
                            data-testid="input-last-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="marco@email.it"
                            className="glass border-border/60 rounded-xl focus:border-primary/60"
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Telefono</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+39 333 000 0000"
                            className="glass border-border/60 rounded-xl focus:border-primary/60"
                            data-testid="input-phone"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="carCategory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Categoria auto preferita</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="glass border-border/60 rounded-xl" data-testid="select-car-category">
                            <SelectValue placeholder="Seleziona una categoria" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="glass-strong rounded-xl border-border/50">
                          <SelectItem value="city_car">City Car (da 200€/mese)</SelectItem>
                          <SelectItem value="berlina">Berlina (da 260€/mese)</SelectItem>
                          <SelectItem value="suv">SUV (da 360€/mese)</SelectItem>
                          <SelectItem value="minivan">Minivan (da 420€/mese)</SelectItem>
                          <SelectItem value="non_so">Non so ancora</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">Messaggio</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder="Descrivici le tue esigenze: quanti km percorri al mese, se hai preferenze su marche o modelli, se hai bisogno di copertura kasko, ecc."
                          className="glass border-border/60 rounded-xl resize-none focus:border-primary/60"
                          data-testid="input-message"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  disabled={createQuote.isPending}
                  className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-white font-bold uppercase tracking-wide text-sm rounded-full hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="button-submit-quote"
                >
                  {createQuote.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Invio in corso...
                    </>
                  ) : (
                    <>
                      <Send size={15} /> Invia richiesta
                    </>
                  )}
                </button>
              </form>
            </Form>
          </motion.div>

          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-6"
          >
            <h2 className="text-xl font-bold">Contatti diretti</h2>

            {[
              {
                icon: Phone,
                label: "Telefono",
                value: "+39 375 822 2849",
                href: "tel:+393758222849",
                testId: "link-phone",
              },
              {
                icon: Mail,
                label: "Email",
                value: "vertix@vertixsrl.it",
                href: "mailto:vertix@vertixsrl.it",
                testId: "link-email",
              },
              {
                icon: MapPin,
                label: "Indirizzo",
                value: "Via Largo Marco Gerra 3, 42124 Reggio Emilia",
                href: undefined,
                testId: "text-address",
              },
              {
                icon: Clock,
                label: "Orari",
                value: "Lun–Ven 9:00–18:00",
                href: undefined,
                testId: "text-hours",
              },
            ].map(({ icon: Icon, label, value, href, testId }) => (
              <div key={label} className="glass rounded-2xl p-5 flex items-start gap-4 hover:border-primary/30 transition-all duration-200">
                <div className="w-9 h-9 bg-primary/15 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{label}</div>
                  {href ? (
                    <a href={href} className="text-sm font-medium hover:text-primary transition-colors" data-testid={testId}>
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium" data-testid={testId}>{value}</span>
                  )}
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-primary/8 border border-primary/20 p-5">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Risposta garantita entro 24 ore</strong> nei giorni lavorativi. Per urgenze, chiama direttamente.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
