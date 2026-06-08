# -*- coding: utf-8 -*-
import json
import os

languages = ['es', 'pt-BR', 'de', 'fr', 'ru', 'ko']
locales_dir = "/Users/sunqiqi/Chinesename/messages/"

translations = {
    "es": {
        "title": "Elija su plan",
        "subtitle": "Desbloquee la experiencia completa de nombres chinos",
        "free": {
          "name": "Plan Gratuito",
          "price": "$0",
          "period": "siempre",
          "features": [
            "1 generación de nombre por día",
            "Significados básicos de caracteres",
            "Guía de pronunciación Pinyin",
            "Exhibición de caligrafía estándar"
          ],
          "cta": "Comenzar Gratis"
        },
        "dayPass": {
          "name": "Pase de 24 Horas",
          "price": "$1.99",
          "period": "24 horas",
          "features": [
            "24 horas de generaciones ilimitadas",
            "Cálculo de Zodiaco (生肖) personalizado por cumpleaños",
            "Guías de trazo de caligrafía interactiva (⏸ pausar/reanudar)",
            "Fondos de pantalla temáticos premium (sin anuncios ni marca de agua)",
            "Descargar sellos vectoriales y reporte PDF",
            "Análisis detallado de Yin-Yang, Wu Xing e I Ching"
          ],
          "cta": "Comprar Pase",
          "badge": "Popular para nombres rápidos"
        },
        "premium": {
          "name": "Premium Mensual",
          "price": "$3.99",
          "period": "por mes",
          "features": [
            "Generaciones ilimitadas en curso",
            "Todas las funciones de pase diario desbloqueadas",
            "Descargar sellos de firma ilimitados",
            "Crear fondos de pantalla de caligrafía ilimitados",
            "Acceso a más de 100 historias de apellidos",
            "Certificado de Nombre Cultural Premium (PDF)"
          ],
          "cta": "Suscribirse Mensualmente",
          "badge": "Ideal para usuarios avanzados"
        },
        "faq": {
          "title": "Preguntas frecuentes sobre precios y facturación",
          "items": [
            {
              "question": "¿Qué métodos de pago aceptan?",
              "answer": "Aceptamos PayPal para todas las transacciones, lo que proporciona pagos seguros, instantáneos y convenientes en todo el mundo. Puede pagar con su saldo de PayPal o tarjetas vinculadas."
            },
            {
              "question": "¿Cuál es la diferencia entre el Pase de 24 horas y el Premium mensual?",
              "answer": "El Pase de 24 horas es un pago único que desbloquea todas las funciones premium durante 24 horas (sin cargos recurrentes). El Premium mensual es una suscripción que le brinda acceso ilimitado continuo, descargas continuas sin marca de agua y desbloquea nuevas funciones premium a medida que se lanzan."
            },
            {
              "question": "¿Qué tan rápido se desbloquean las funciones premium después del pago?",
              "answer": "¡Al instante! Tan pronto como se complete la transacción, las funciones premium se desbloquearán inmediatamente en su navegador. Se le redirigirá para ver su informe cultural detallado, comenzar animaciones de trazos y descargar sellos vectoriales."
            },
            {
              "question": "¿Se me cobrará automáticamente después de que expire mi plan?",
              "answer": "Absolutamente no. Todos nuestros planes (incluidos el Premium mensual y el Pase de 24 horas) son estrictamente pagos únicos. No admitimos renovaciones automáticas ni cargos recurrentes, y nunca se le facturará automáticamente. Cuando finalice su período de acceso, su cuenta simplemente volverá al nivel gratuito."
            }
          ]
        }
    },
    "pt-BR": {
        "title": "Escolha seu plano",
        "subtitle": "Desbloqueie a experiência completa de nomes chineses",
        "free": {
          "name": "Plano Gratuito",
          "price": "$0",
          "period": "para sempre",
          "features": [
            "1 geração de nome por dia",
            "Significados básicos dos caracteres",
            "Guia de pronúncia Pinyin",
            "Exibição de caligrafia padrão"
          ],
          "cta": "Iniciar Grátis"
        },
        "dayPass": {
          "name": "Passe de 24 Horas",
          "price": "$1.99",
          "period": "24 horas",
          "features": [
            "24 horas de gerações ilimitadas",
            "Cálculo do Zodíaco (生肖) personalizado por data de nascimento",
            "Guias de traço de caligrafia interativos (⏸ pausar/retomar)",
            "Papéis de parede temáticos premium (sem anúncios/marca d'água)",
            "Baixar selos vetoriais e relatório PDF",
            "Análise detalhada de Yin-Yang, Wu Xing e I Ching"
          ],
          "cta": "Comprar Passe",
          "badge": "Popular para nomes rápidos"
        },
        "premium": {
          "name": "Premium Mensal",
          "price": "$3.99",
          "period": "por mês",
          "features": [
            "Gerações ilimitadas contínuas",
            "Todos os recursos do passe diário desbloqueados",
            "Baixar selos de assinatura ilimitados",
            "Criar papéis de parede de caligrafia ilimitados",
            "Acesso a mais de 100 histórias de sobrenomes",
            "Certificado de Nome Cultural Premium (PDF)"
          ],
          "cta": "Inscrever-se Mensalmente",
          "badge": "Ideal para usuários frequentes"
        },
        "faq": {
          "title": "Perguntas frequentes sobre preços e cobrança",
          "items": [
            {
              "question": "Quais métodos de pagamento vocês aceitam?",
              "answer": "Aceitamos PayPal para todas as transações, proporcionando pagamentos seguros, instantâneos e convenientes em todo o mundo. Você pode pagar com seu saldo do PayPal ou cartões vinculados."
            },
            {
              "question": "Qual é a diferença entre o Passe de 24 Horas e o Premium Mensal?",
              "answer": "O Passe de 24 Horas é um pagamento único que desbloqueia todos os recursos premium por 24 horas (sem cobranças recorrentes). O Premium Mensal é uma assinatura que oferece acesso ilimitado contínuo, downloads contínuos sem marca d'água e desbloqueia novos recursos premium conforme são lançados."
            },
            {
              "question": "Com que rapidez os recursos premium são desbloqueados após o pagamento?",
              "answer": "Instantaneamente! Assim que a transação for concluída, os recursos premium serão desbloqueados imediatamente em seu navegador. Você será redirecionado para visualizar seu relatório cultural detalhado, iniciar animações de traços e baixar selos vetoriais."
            },
            {
              "question": "Serei cobrado automaticamente após o vencimento do meu plano?",
              "answer": "Absolutamente não. Todos os nossos planos (incluindo o Premium Mensal e o Passe de 24 Horas) são pagamentos estritamente únicos. Não oferecemos suporte a renovações automáticas ou cobranças recorrentes e você nunca será cobrado automaticamente. Quando o seu período de acesso terminar, sua conta simplesmente retornará ao nível gratuito."
            }
          ]
        }
    },
    "de": {
        "title": "Wählen Sie Ihren Tarif",
        "subtitle": "Schalten Sie das volle chinesische Namenserlebnis frei",
        "free": {
          "name": "Kostenloser Tarif",
          "price": "$0",
          "period": "für immer",
          "features": [
            "1 Namensgenerierung pro Tag",
            "Grundlegende Zeichenbedeutungen",
            "Pinyin-Ausspracheführer",
            "Standard-Kalligraphieanzeige"
          ],
          "cta": "Kostenlos starten"
        },
        "dayPass": {
          "name": "24-Stunden-Tagespass",
          "price": "$1.99",
          "period": "24 Stunden",
          "features": [
            "24 Stunden unbegrenzte Generierungen",
            "Personalisierte Tierkreiszeichen (生肖) Berechnung nach Geburtstag",
            "Interaktive Anleitung zur Strichreihenfolge (⏸ Pause/Fortsetzen)",
            "Premium-Themen-Hintergrundbilder (ohne Werbung/Wasserzeichen)",
            "Vektor-Namenssiegel & PDF-Bericht herunterladen",
            "Detaillierte Yin-Yang-, Wu-Xing- & I-Ging-Analyse"
          ],
          "cta": "Tagespass kaufen",
          "badge": "Beliebt für schnelle Namen"
        },
        "premium": {
          "name": "Premium Monatlich",
          "price": "$3.99",
          "period": "pro Monat",
          "features": [
            "Laufende unbegrenzte Generierungen",
            "Alle Funktionen des Tagespasses freigeschaltet",
            "Unbegrenzte Namenssiegel herunterladen",
            "Unbegrenzte Kalligraphie-Hintergrundbilder erstellen",
            "Zugang zu über 100 Nachnamengeschichten",
            "Premium-Kultur-Namenszertifikat (PDF)"
          ],
          "cta": "Monatlich abonnieren",
          "badge": "Bestens für Power-User"
        },
        "faq": {
          "title": "Häufig gestellte Fragen zu Preisen und Abrechnung",
          "items": [
            {
              "question": "Welche Zahlungsmethoden akzeptieren Sie?",
              "answer": "Wir akzeptieren PayPal für alle Transaktionen und bieten sichere, sofortige und bequeme Zahlungen weltweit. Sie können mit Ihrem PayPal-Guthaben oder verknüpften Karten bezahlen."
            },
            {
              "question": "Was ist der Unterschied zwischen dem 24-Stunden-Tagespass und dem monatlichen Premium?",
              "answer": "Der 24-Stunden-Tagespass ist eine einmalige Zahlung, die alle Premium-Funktionen für 24 Stunden freischaltet (keine wiederkehrenden Gebühren). Das monatliche Premium ist ein Abonnement, das Ihnen dauerhaften, unbegrenzten Zugriff und unbegrenzte, wasserzeichenfreie Downloads bietet sowie neue Premium-Funktionen freischaltet, sobald diese verfügbar sind."
            },
            {
              "question": "Wie schnell werden die Premium-Funktionen nach der Zahlung freigeschaltet?",
              "answer": "Sofort! Sobald die Transaktion abgeschlossen ist, werden die Premium-Funktionen sofort in Ihrem Browser freigeschaltet. Sie werden weitergeleitet, um Ihren detaillierten Kulturbericht anzuzeigen, Strichanimationen zu starten und Vektorsiegel herunterzuladen."
            },
            {
              "question": "Wird mir nach Ablauf meines Tarifs automatisch etwas berechnet?",
              "answer": "Absolut nicht. Alle unsere Tarife (einschließlich des monatlichen Premium-Tarifs und des 24-Stunden-Tagespasses) sind strikt einmalige Zahlungen. Wir unterstützen keine automatischen Verlängerungen oder wiederkehrenden Gebühren, und Ihnen wird niemals automatisch etwas berechnet. Wenn Ihr Zugangszeitraum endet, wird Ihr Konto einfach auf den kostenlosen Tarif zurückgestuft."
            }
          ]
        }
    },
    "fr": {
        "title": "Choisissez votre forfait",
        "subtitle": "Débloquez l'expérience complète des noms chinois",
        "free": {
          "name": "Forfait Gratuit",
          "price": "$0",
          "period": "toujours",
          "features": [
            "1 génération de nom par jour",
            "Significations de base des caractères",
            "Guide de prononciation Pinyin",
            "Affichage de la calligraphie standard"
          ],
          "cta": "Démarrer Gratuitement"
        },
        "dayPass": {
          "name": "Passe 24 Heures",
          "price": "$1.99",
          "period": "24 heures",
          "features": [
            "24 heures de générations illimitées",
            "Calcul personnalisé du Zodiaque (生肖) selon l'anniversaire",
            "Guides interactifs du tracé des traits (⏸ pause/reprendre)",
            "Fonds d'écran thématiques premium (sans publicité ni filigrane)",
            "Télécharger des sceaux vectoriels & rapport PDF",
            "Analyse détaillée Yin-Yang, Wu Xing & Yi Jing"
          ],
          "cta": "Acheter le Passe",
          "badge": "Populaire pour les noms rapides"
        },
        "premium": {
          "name": "Premium Mensuel",
          "price": "$3.99",
          "period": "par mois",
          "features": [
            "Générations illimitées en cours",
            "Toutes les fonctionnalités du passe débloquées",
            "Télécharger des sceaux de signature illimités",
            "Créer des fonds d'écran de calligraphie illimités",
            "Accès à plus de 100 histoires de noms de famille",
            "Certificat de Nom Culturel Premium (PDF)"
          ],
          "cta": "S'abonner Mensuellement",
          "badge": "Idéal pour les utilisateurs intensifs"
        },
        "faq": {
          "title": "FAQ Tarifs & Facturation",
          "items": [
            {
              "question": "Quels modes de paiement acceptez-vous ?",
              "answer": "Nous acceptons PayPal pour toutes les transactions, offrant des paiements sécurisés, instantanés et pratiques dans le monde entier. Vous pouvez payer avec votre solde PayPal ou vos cartes associées."
            },
            {
              "question": "Quelle est la différence entre le Passe 24 Heures et le Premium Mensuel ?",
              "answer": "Le Passe 24 Heures est un paiement unique qui débloque toutes les fonctionnalités premium pendant 24 heures (pas de frais récurrents). Le Premium Mensuel est un abonnement qui vous donne un accès illimité permanent, des téléchargements continus sans filigrane et débloque les nouvelles fonctionnalités premium dès leur lancement."
            },
            {
              "question": "À quelle vitesse les fonctionnalités premium sont-elles débloquées après le paiement ?",
              "answer": "Instantanément ! Dès que la transaction est finalisée, les fonctionnalités premium sont immédiatement débloquées dans votre navigateur. Vous serez redirigé pour consulter votre rapport culturel détaillé, lancer des animations de tracé et télécharger des sceaux vectoriels."
            },
            {
              "question": "Serai-je facturé automatiquement après l'expiration de mon forfait ?",
              "answer": "Absolument pas. Tous nos forfaits (y compris le Premium Mensuel et le Passe 24 Heures) sont strictement des paiements uniques. Nous ne prenons pas en charge les renouvellements automatiques ou les frais récurrents, et vous ne serez jamais facturé automatiquement. Lorsque votre période d'accès prend fin, votre compte revient simplement au niveau gratuit."
            }
          ]
        }
    },
    "ru": {
        "title": "Выберите тарифный план",
        "subtitle": "Разблокируйте весь опыт создания китайских имен",
        "free": {
          "name": "Бесплатный тариф",
          "price": "$0",
          "period": "всегда",
          "features": [
            "1 генерация имени в день",
            "Базовые значения иероглифов",
            "Руководство по произношению пиньинь",
            "Стандартное каллиграфическое отображение"
          ],
          "cta": "Начать бесплатно"
        },
        "dayPass": {
          "name": "Дневной пропуск на 24 часа",
          "price": "$1.99",
          "period": "24 часа",
          "features": [
            "24 часа безлимитных генераций",
            "Расчет китайского знака зодиака (生肖) по дню рождения",
            "Интерактивное руководство по написанию черт (⏸ пауза/продолжить)",
            "Премиальные тематические обои (без рекламы и водяных знаков)",
            "Скачивание векторных печатей и отчета в формате PDF",
            "Подробный анализ Инь-Ян, У-Син и И Цзин"
          ],
          "cta": "Купить пропуск",
          "badge": "Популярно для быстрого выбора"
        },
        "premium": {
          "name": "Премиум ежемесячно",
          "price": "$3.99",
          "period": "в месяц",
          "features": [
            "Постоянные безлимитные генерации",
            "Все функции дневного пропуска разблокированы",
            "Скачивание неограниченного числа печатей",
            "Создание неограниченного числа каллиграфических обоев",
            "Доступ к историям более 100 фамилий",
            "Премиальный культурный сертификат имени (PDF)"
          ],
          "cta": "Подписаться ежемесячно",
          "badge": "Лучшее для активных пользователей"
        },
        "faq": {
          "title": "Часто задаваемые вопросы о ценах и оплате",
          "items": [
            {
              "question": "Какие способы оплаты вы принимаете?",
              "answer": "Мы принимаем PayPal для всех транзакций, обеспечивая безопасные, мгновенные и удобные платежи по всему миру. Вы можете оплатить с помощью баланса PayPal или привязанных карт."
            },
            {
              "question": "В чем разница между дневным пропуском на 24 часа и месячным премиумом?",
              "answer": "Дневной пропуск на 24 часа — это разовый платеж, который открывает доступ ко всем премиум-функциям на 24 часа (без автопродления). Месячный премиум — это подписка, которая предоставляет постоянный безлимитный доступ, скачивание без водяных знаков и доступ к новым премиум-функциям по мере их запуска."
            },
            {
              "question": "Как быстро открываются премиум-функции после оплаты?",
              "answer": "Мгновенно! Как только транзакция будет завершена, премиум-функции сразу же станут доступны в вашем браузере. Вы будете перенаправлены для просмотра подробного отчета, запуска анимации написания черт и скачивания векторных печатей."
            },
            {
              "question": "Будет ли с меня автоматически списываться плата после истечения срока действия тарифа?",
              "answer": "Абсолютно нет. Все наши тарифные планы (включая Ежемесячный премиум и Дневной пропуск на 24 часа) — это строго разовые платежи. Мы не поддерживаем автопродление или периодические списания средств, и вам никогда не будут выставлены счета автоматически. По истечении периода доступа ваша учетная запись просто вернется на бесплатный тариф."
            }
          ]
        }
    },
    "ko": {
        "title": "요금제 선택",
        "subtitle": "중국어 이름 서비스의 모든 혜택을 누려보세요",
        "free": {
          "name": "무료 요금제",
          "price": "$0",
          "period": "평생",
          "features": [
            "하루 1회 이름 생성",
            "기본 한자 의미 제공",
            "병음 발음 안내",
            "기본 서예 디스플레이"
          ],
          "cta": "무료로 시작하기"
        },
        "dayPass": {
          "name": "24시간 이용권",
          "price": "$1.99",
          "period": "24시간",
          "features": [
            "24시간 동안 무제한 생성",
            "생년월일 기준 개인화된 십이지(生肖) 분석",
            "인터랙티브 서예 획순 쓰기 가이드 (⏸ 일시정지/재개)",
            "프리미엄 테마 배경화면 (광고 및 워터마크 없음)",
            "벡터 인장 및 상세 PDF 보고서 다운로드",
            "상세 음양오행 및 주역 괘상 분석 보고서"
          ],
          "cta": "이용권 구매",
          "badge": "빠른 작명에 인기"
        },
        "premium": {
          "name": "월간 프리미엄",
          "price": "$3.99",
          "period": "매월",
          "features": [
            "지속적인 무제한 이름 생성",
            "24시간 이용권의 모든 기능 포함",
            "낙관 인장 무제한 다운로드",
            "서예 배경화면 무제한 생성",
            "100대 성씨 유래 스토리 해제",
            "프리미엄 문화 작명 인증서 (PDF)"
          ],
          "cta": "정기 구독하기",
          "badge": "파워 유저에게 추천"
        },
        "faq": {
          "title": "결제 및 요금 관련 자주 묻는 질문",
          "items": [
            {
              "question": "어떤 결제 수단을 사용할 수 있나요?",
              "answer": "모든 거래에 PayPal을 사용할 수 있으며, 전 세계 어디서나 안전하고 즉각적이며 편리한 결제를 지원합니다. PayPal 잔액 또는 연동된 카드로 결제하실 수 있습니다."
            },
            {
              "question": "24시간 이용권과 월간 프리미엄의 차이점은 무엇인가요?",
              "answer": "24시간 이용권은 추가 요금 발생 없이 24시간 동안 모든 프리미엄 기능을 일회성 결제로 잠금 해제합니다. 월간 프리미엄은 정기 구독 요금제로, 지속적인 무제한 이용과 워터마크 없는 무제한 다운로드를 제공하며 신규 출시되는 프리미엄 기능도 즉시 사용하실 수 있습니다."
            },
            {
              "question": "결제 후 프리미엄 기능은 얼마나 빨리 활성화되나요?",
              "answer": "즉시 활성화됩니다! 결제가 완료되는 즉시 브라우저에서 프리미엄 권한이 즉시 잠금 해제됩니다. 상세 분석 보고서 확인, 획순 쓰기 애니메이션 시청, 벡터 인장 다운로드 페이지로 바로 이동하게 됩니다."
            },
            {
              "question": "요금제 만료 후 자동으로 요금이 청구되나요?",
              "answer": "절대 청구되지 않습니다. 월간 프리미엄과 24시간 이용권을 포함한 모든 요금제는 철저히 일회성 단발 결제 방식으로만 운영됩니다. 자동 갱신이나 정기 구독 결제를 일체 지원하지 않으므로 자동으로 요금이 청구되는 일은 절대 없습니다. 이용 기간이 끝나면 계정은 다시 무료 요금제로 자동 전환됩니다."
            }
          ]
        }
    }
}

for lang in languages:
    filepath = os.path.join(locales_dir, f"{lang}.json")
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        # Replace the entire pricing block with translated version
        if "pricing" in data and lang in translations:
            data["pricing"]["title"] = translations[lang]["title"]
            data["pricing"]["subtitle"] = translations[lang]["subtitle"]
            data["pricing"]["free"] = translations[lang]["free"]
            data["pricing"]["dayPass"] = translations[lang]["dayPass"]
            data["pricing"]["premium"] = translations[lang]["premium"]
            data["pricing"]["faq"] = translations[lang]["faq"]
            
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"Successfully updated translation structures for: {lang}")
