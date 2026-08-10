"use client";

import {
  UploadCloud,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  FileText,
  X,
} from "lucide-react";

import { useRef, useState } from "react";

import { motion } from "framer-motion";

import styles from "./apply.module.css";

interface Props {
  jobOfferId: string;
}

export default function ApplyForm({
  jobOfferId,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const fileInputRef =
    useRef<HTMLInputElement>(null);

  /*
   * Gestion du fichier CV
   */
  function handleFileChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) {
      setSelectedFile(null);
      return;
    }

    /*
     * Vérification PDF
     */
    if (
      file.type !== "application/pdf"
    ) {
      setMessage(
        "Veuillez sélectionner un fichier PDF."
      );

      e.target.value = "";
      setSelectedFile(null);

      return;
    }

    /*
     * Vérification taille
     */
    if (
      file.size > 5 * 1024 * 1024
    ) {
      setMessage(
        "Le CV ne doit pas dépasser 5 Mo."
      );

      e.target.value = "";
      setSelectedFile(null);

      return;
    }

    setMessage("");
    setSelectedFile(file);
  }

  /*
   * Supprimer le CV sélectionné
   */
  function removeFile() {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  /*
   * Soumission du formulaire
   */
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const form = e.currentTarget;

    const formData =
      new FormData(form);

    /*
     * Ajouter l'identifiant de l'offre
     */
    formData.append(
      "jobOfferId",
      jobOfferId
    );

    /*
     * Récupérer le CV
     */
    const cv =
      formData.get("cv") as File | null;

    /*
     * Vérification du CV
     */
    if (
      !cv ||
      cv.size === 0
    ) {
      setMessage(
        "Veuillez sélectionner votre CV."
      );

      setLoading(false);

      return;
    }

    if (
      cv.type !== "application/pdf"
    ) {
      setMessage(
        "Veuillez sélectionner un fichier PDF."
      );

      setLoading(false);

      return;
    }

    if (
      cv.size > 5 * 1024 * 1024
    ) {
      setMessage(
        "Le CV ne doit pas dépasser 5 Mo."
      );

      setLoading(false);

      return;
    }

    try {
      const response =
        await fetch(
          "http://localhost:4000/applications",
          {
            method: "POST",

            /*
             * IMPORTANT :
             *
             * Ne PAS mettre :
             *
             * Content-Type:
             * multipart/form-data
             *
             * Le navigateur le fait automatiquement
             * avec la boundary.
             */
            body: formData,
          }
        );

      const result =
        await response.json();

      console.log(
        "Réponse backend :",
        result
      );

      if (!response.ok) {
        throw new Error(
          result?.message ||
            "Erreur API"
        );
      }

      /*
       * Succès
       */
      setMessage(
        "Votre candidature a été envoyée avec succès."
      );

      /*
       * Réinitialiser le formulaire
       */
      form.reset();

      setSelectedFile(null);

    } catch (error) {
      console.error(
        "Erreur candidature :",
        error
      );

      setMessage(
        "Erreur lors de l'envoi de la candidature."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
      className={styles.container}
    >

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <div className={styles.header}>

        <div className={styles.headerBadge}>
          <BriefcaseIcon />
          <span>
            CANDIDATURE
          </span>
        </div>

        <h2>
          Postuler à cette offre
        </h2>

        <p>
          Rejoignez SUAI et envoyez votre
          candidature à notre équipe RH.
        </p>

      </div>


      {/* ========================= */}
      {/* FORM */}
      {/* ========================= */}

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >

        {/* ========================= */}
        {/* INFORMATIONS PERSONNELLES */}
        {/* ========================= */}

        <div className={styles.grid}>

          {/* PRÉNOM */}

          <div className={styles.field}>

            <label htmlFor="firstName">
              Prénom *
            </label>

            <div
              className={
                styles.inputWrapper
              }
            >

              <User size={18} />

              <input
                id="firstName"
                name="firstName"
                type="text"
                required
                placeholder="Votre prénom"
              />

            </div>

          </div>


          {/* NOM */}

          <div className={styles.field}>

            <label htmlFor="lastName">
              Nom *
            </label>

            <div
              className={
                styles.inputWrapper
              }
            >

              <User size={18} />

              <input
                id="lastName"
                name="lastName"
                type="text"
                required
                placeholder="Votre nom"
              />

            </div>

          </div>

        </div>


        {/* ========================= */}
        {/* EMAIL + TELEPHONE */}
        {/* ========================= */}

        <div className={styles.grid}>

          {/* EMAIL */}

          <div className={styles.field}>

            <label htmlFor="email">
              Email *
            </label>

            <div
              className={
                styles.inputWrapper
              }
            >

              <Mail size={18} />

              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="email@example.com"
              />

            </div>

          </div>


          {/* TELEPHONE */}

          <div className={styles.field}>

            <label htmlFor="phone">
              Téléphone *
            </label>

            <div
              className={
                styles.inputWrapper
              }
            >

              <Phone size={18} />

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+216 XX XXX XXX"
              />

            </div>

          </div>

        </div>


        {/* ========================= */}
        {/* CV */}
        {/* ========================= */}

        <div className={styles.field}>

          <div
            className={
              styles.labelRow
            }
          >

            <label htmlFor="cv">
              Curriculum Vitae *
            </label>

            <span>
              PDF • Max 5 Mo
            </span>

          </div>


          {!selectedFile ? (

            <label
              htmlFor="cv"
              className={
                styles.fileBox
              }
            >

              <div
                className={
                  styles.fileIcon
                }
              >

                <UploadCloud
                  size={28}
                />

              </div>


              <div
                className={
                  styles.fileContent
                }
              >

                <strong>
                  Déposez votre CV ici
                </strong>

                <span>
                  ou cliquez pour sélectionner
                </span>

              </div>


              <div
                className={
                  styles.fileInfo
                }
              >

                Format PDF uniquement
                <br />
                Taille maximale : 5 Mo

              </div>


              <input
                ref={fileInputRef}
                id="cv"
                name="cv"
                type="file"
                accept=".pdf,application/pdf"
                required
                onChange={
                  handleFileChange
                }
              />

            </label>

          ) : (

            <div
              className={
                styles.selectedFile
              }
            >

              <div
                className={
                  styles.selectedFileIcon
                }
              >

                <FileText
                  size={26}
                />

              </div>


              <div
                className={
                  styles.selectedFileInfo
                }
              >

                <strong>
                  {selectedFile.name}
                </strong>

                <span>
                  {(
                    selectedFile.size /
                    1024 /
                    1024
                  ).toFixed(2)}{" "}
                  Mo
                </span>

              </div>


              <button
                type="button"
                onClick={
                  removeFile
                }
                className={
                  styles.removeFile
                }
                aria-label="Supprimer le CV"
              >

                <X size={18} />

              </button>

            </div>

          )}

        </div>


        {/* ========================= */}
        {/* MESSAGE */}
        {/* ========================= */}

        <div className={styles.field}>

          <label htmlFor="message">
            Message
          </label>

          <div
            className={
              styles.textareaWrapper
            }
          >

            <MessageSquare
              size={18}
            />

            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Présentez-vous et expliquez-nous votre motivation..."
            />

          </div>

        </div>


        {/* ========================= */}
        {/* BUTTON */}
        {/* ========================= */}

        <button
          type="submit"
          disabled={loading}
          className={
            styles.button
          }
        >

          <Send size={18} />

          {loading
            ? "Envoi en cours..."
            : "Envoyer ma candidature"
          }

        </button>


        {/* ========================= */}
        {/* MESSAGE RESULTAT */}
        {/* ========================= */}

        {message && (

          <div
            className={
              message.includes(
                "succès"
              )
                ? styles.successMessage
                : styles.errorMessage
            }
          >

            {message}

          </div>

        )}

      </form>

    </motion.section>
  );
}


/*
 * Petite icône interne
 */
function BriefcaseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        width="20"
        height="14"
        x="2"
        y="7"
        rx="2"
      />

      <path
        d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
      />

    </svg>
  );
}