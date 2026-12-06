import re
import sys
import unittest
from pathlib import Path


sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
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


if __name__ == "__main__":
    unittest.main()
