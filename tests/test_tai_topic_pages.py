import re
import sys
import unittest
from pathlib import Path


sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from clean_tai_topics import clean_topic_markdown
from generate_topic_mp3 import topic_path


class TaiTopicPageTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(__file__).resolve().parents[1]
        self.temario = self.root / "OPOSICIONES" / "TAI AGE" / "TEMARIO"

    def test_all_34_topics_have_markdown_sources(self):
        topics = list(self.temario.glob("BLOQUE */*.md"))
        topics = [path for path in topics if re.search(r"(?:Tema|TEMA) \d{2}\.md$", path.name)]
        self.assertEqual(len(topics), 34)

    def test_app_uses_one_visual_page_generator_for_all_topics(self):
        data = (self.root / "js" / "tai-age-data.js").read_text(encoding="utf-8")
        app = (self.root / "js" / "tai-age-app.js").read_text(encoding="utf-8")
        html = (self.root / "tai-age.html").read_text(encoding="utf-8")

        self.assertIn("makeTopic(34,", data)
        self.assertIn("function openTopicStudyPage(topic, mode)", app)
        self.assertIn("Mapa jerárquico de los apuntes", app)
        self.assertIn("Descargar infografía SVG", app)
        self.assertIn("data-tai-summary", html + app)
        self.assertIn("Velocidad<select class=\"speech-speed\"", app)
        self.assertIn("Progreso de lectura", app)
        self.assertIn("assets/audio/tai-manifest.json", app)
        self.assertIn("Descargar apuntes", app)
        self.assertIn('data-tai-read-topic="${topic.n}">Tema completo ↗</button>', app)
        self.assertNotIn('href="${url}" target="_blank" rel="noopener">Tema completo', app)
        self.assertIn("event.stopPropagation()", app)
        self.assertIn("js/tai-age-app.js?v=20261206-reader", html)

    def test_mp3_generator_resolves_tai_topics_in_each_block(self):
        self.assertEqual(topic_path(1, "tai-age"), self.temario / "BLOQUE I" / "Tema 01.md")
        self.assertEqual(topic_path(10, "tai-age"), self.temario / "BLOQUE II" / "Tema 10.md")
        self.assertEqual(topic_path(24, "tai-age"), self.temario / "BLOQUE III" / "Tema 24.md")
        self.assertEqual(topic_path(34, "tai-age"), self.temario / "BLOQUE IV" / "Tema 34.md")

    def test_topic_cleanup_removes_interface_noise_and_preserves_study_text(self):
        source = (self.temario / "BLOQUE I" / "Tema 01.md").read_text(encoding="utf-8-sig")
        cleaned = clean_topic_markdown(source, 1)

        self.assertIn("# Tema 1: La Constitución Española de 1978. La Corona", cleaned)
        self.assertIn("> **Programa:** La Constitución Española de 1978. Derechos y deberes fundamentales.", cleaned)
        self.assertIn("### Artículo 1", cleaned)
        self.assertIn("La soberanía nacional reside en el pueblo español", cleaned)
        self.assertNotIn("Elegir cuántas", cleaned)
        self.assertNotIn("Hacer test Art.", cleaned)
        self.assertNotIn("Regístrate para recibir actualizaciones", cleaned)
        self.assertNotIn("Art. 0", cleaned)
        self.assertEqual(clean_topic_markdown(cleaned, 1), cleaned)

    def test_topic_cleanup_removes_repeated_navigation_labels_from_all_topics(self):
        topics = sorted(self.temario.glob("BLOQUE */Tema *.md"))
        topics += sorted(self.temario.glob("BLOQUE */TEMA *.md"))
        self.assertEqual(len(topics), 34)

        for path in topics:
            number = int(re.search(r"\d+", path.stem).group())
            cleaned = clean_topic_markdown(path.read_text(encoding="utf-8-sig"), number)
            self.assertNotIn("TAI Bloque", cleaned, path.name)


if __name__ == "__main__":
    unittest.main()
